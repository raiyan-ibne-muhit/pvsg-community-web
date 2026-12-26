import { randomUUID } from "node:crypto";
import {
  generateSessionToken,
  generateVerificationCode,
  hashPassword,
  hashSessionToken,
  hashVerificationCode,
  verifyCodeHash,
  verifyPassword,
} from "./crypto";
import { deliverVerificationCode } from "./delivery";
import { SESSION_TTL_SECONDS } from "./http";
import type {
  DeliveryStatus,
  PersistenceMode,
  PublicUser,
  RegisterPayload,
  VerificationChannel,
} from "./types";

const MAX_FAILED_LOGIN_ATTEMPTS = 5;
const LOGIN_LOCK_MS = 15 * 60 * 1000;
const CODE_TTL_MS = 10 * 60 * 1000;
const CODE_MAX_ATTEMPTS = 5;
const RESEND_COOLDOWN_MS = 60 * 1000;

interface StoredUser {
  id: string;
  username: string;
  email: string;
  phoneNumber: string;
  passwordHash: string;
  name: string;
  dob: string;
  address: string;
  emailVerifiedAt: string | null;
  phoneVerifiedAt: string | null;
  failedLoginAttempts: number;
  lockedUntilMs: number | null;
  joinedAt: string;
  updatedAt: string;
}

interface StoredSession {
  userId: string;
  tokenHash: string;
  expiresAtMs: number;
  createdAtMs: number;
}

interface StoredVerificationCode {
  id: string;
  userId: string;
  channel: VerificationChannel;
  destination: string;
  codeHash: string;
  attempts: number;
  maxAttempts: number;
  expiresAtMs: number;
  consumedAtMs: number | null;
  createdAtMs: number;
}

interface AuthPreviewStore {
  users: Map<string, StoredUser>;
  sessions: Map<string, StoredSession>;
  codes: StoredVerificationCode[];
}

const globalStore = globalThis as typeof globalThis & {
  __pvsgAuthPreviewStore?: AuthPreviewStore;
};

function getStore(): AuthPreviewStore {
  if (!globalStore.__pvsgAuthPreviewStore) {
    globalStore.__pvsgAuthPreviewStore = {
      users: new Map(),
      sessions: new Map(),
      codes: [],
    };
  }
  return globalStore.__pvsgAuthPreviewStore;
}

export function getPersistenceStatus(): {
  persistenceMode: PersistenceMode;
  databaseConfigured: boolean;
} {
  return {
    persistenceMode: "preview-memory",
    databaseConfigured: Boolean(process.env.DATABASE_URL?.trim()),
  };
}

export function toPublicUser(user: StoredUser): PublicUser {
  const emailVerified = user.emailVerifiedAt !== null;
  const phoneVerified = user.phoneVerifiedAt !== null;
  return {
    id: user.id,
    username: user.username,
    email: user.email,
    phoneNumber: user.phoneNumber,
    name: user.name,
    dob: user.dob,
    address: user.address,
    emailVerified,
    phoneVerified,
    isFullyVerified: emailVerified && phoneVerified,
    joinedAt: user.joinedAt,
  };
}

export function createUserRecord(
  input: RegisterPayload
): { ok: true; user: PublicUser } | { ok: false; field: string; message: string } {
  const store = getStore();
  const emailLower = input.email.toLowerCase();
  const usernameLower = input.username.toLowerCase();

  for (const existing of store.users.values()) {
    if (existing.email.toLowerCase() === emailLower) {
      return { ok: false, field: "email", message: "An account with this email already exists." };
    }
    if (existing.phoneNumber === input.phoneNumber) {
      return {
        ok: false,
        field: "phoneNumber",
        message: "An account with this phone number already exists.",
      };
    }
    if (existing.username.toLowerCase() === usernameLower) {
      return { ok: false, field: "username", message: "This username is already taken." };
    }
  }

  const nowIso = new Date().toISOString();
  const record: StoredUser = {
    id: randomUUID(),
    username: input.username,
    email: emailLower,
    phoneNumber: input.phoneNumber,
    passwordHash: hashPassword(input.password),
    name: input.name,
    dob: input.dob,
    address: input.address,
    emailVerifiedAt: null,
    phoneVerifiedAt: null,
    failedLoginAttempts: 0,
    lockedUntilMs: null,
    joinedAt: nowIso,
    updatedAt: nowIso,
  };

  store.users.set(record.id, record);
  return { ok: true, user: toPublicUser(record) };
}

export function authenticateUser(
  identifier: { kind: VerificationChannel; value: string },
  password: string
):
  | { ok: true; user: PublicUser }
  | { ok: false; status: number; message: string } {
  const store = getStore();
  const now = Date.now();

  let matched: StoredUser | undefined;
  for (const user of store.users.values()) {
    if (identifier.kind === "email" && user.email.toLowerCase() === identifier.value) {
      matched = user;
      break;
    }
    if (identifier.kind === "phone" && user.phoneNumber === identifier.value) {
      matched = user;
      break;
    }
  }

  if (!matched) {
    return {
      ok: false,
      status: 401,
      message: "Invalid email/phone number or password.",
    };
  }

  if (matched.lockedUntilMs && matched.lockedUntilMs > now) {
    const minutesLeft = Math.ceil((matched.lockedUntilMs - now) / 60000);
    return {
      ok: false,
      status: 429,
      message: `Too many failed sign-in attempts. Try again in ${minutesLeft} minute${minutesLeft === 1 ? "" : "s"}.`,
    };
  }

  if (!verifyPassword(password, matched.passwordHash)) {
    matched.failedLoginAttempts += 1;
    matched.updatedAt = new Date(now).toISOString();
    if (matched.failedLoginAttempts >= MAX_FAILED_LOGIN_ATTEMPTS) {
      matched.lockedUntilMs = now + LOGIN_LOCK_MS;
      matched.failedLoginAttempts = 0;
      return {
        ok: false,
        status: 429,
        message: "Too many failed sign-in attempts. Account locked for 15 minutes.",
      };
    }
    return {
      ok: false,
      status: 401,
      message: "Invalid email/phone number or password.",
    };
  }

  matched.failedLoginAttempts = 0;
  matched.lockedUntilMs = null;
  matched.updatedAt = new Date(now).toISOString();
  return { ok: true, user: toPublicUser(matched) };
}

export function createSessionForUser(userId: string): string {
  const store = getStore();
  const token = generateSessionToken();
  const tokenHash = hashSessionToken(token);
  const now = Date.now();
  store.sessions.set(tokenHash, {
    userId,
    tokenHash,
    createdAtMs: now,
    expiresAtMs: now + SESSION_TTL_SECONDS * 1000,
  });
  return token;
}

export function getUserForSessionToken(token: string | null): PublicUser | null {
  if (!token) return null;
  const store = getStore();
  const tokenHash = hashSessionToken(token);
  const session = store.sessions.get(tokenHash);
  if (!session) return null;

  if (session.expiresAtMs <= Date.now()) {
    store.sessions.delete(tokenHash);
    return null;
  }

  const user = store.users.get(session.userId);
  return user ? toPublicUser(user) : null;
}

export function revokeSessionToken(token: string | null): void {
  if (!token) return;
  const store = getStore();
  store.sessions.delete(hashSessionToken(token));
}

export async function issueVerificationForChannel(
  userId: string,
  channel: VerificationChannel,
  options?: { bypassCooldown?: boolean }
): Promise<
  | { ok: true; delivery: DeliveryStatus }
  | { ok: false; status: number; message: string; retryAfterSeconds?: number }
> {
  const store = getStore();
  const user = store.users.get(userId);
  if (!user) {
    return { ok: false, status: 404, message: "Account not found." };
  }

  if (channel === "email" && user.emailVerifiedAt) {
    return { ok: false, status: 409, message: "Email is already verified." };
  }
  if (channel === "phone" && user.phoneVerifiedAt) {
    return { ok: false, status: 409, message: "Phone number is already verified." };
  }

  const now = Date.now();
  if (!options?.bypassCooldown) {
    const latest = [...store.codes]
      .filter((entry) => entry.userId === userId && entry.channel === channel)
      .sort((a, b) => b.createdAtMs - a.createdAtMs)[0];

    if (latest && now - latest.createdAtMs < RESEND_COOLDOWN_MS) {
      const retryAfterSeconds = Math.ceil((RESEND_COOLDOWN_MS - (now - latest.createdAtMs)) / 1000);
      return {
        ok: false,
        status: 429,
        retryAfterSeconds,
        message: `Please wait ${retryAfterSeconds}s before requesting another code.`,
      };
    }
  }

  // Invalidate any previous unconsumed code for this user + channel
  for (const entry of store.codes) {
    if (entry.userId === userId && entry.channel === channel && entry.consumedAtMs === null) {
      entry.consumedAtMs = now;
    }
  }

  const code = generateVerificationCode();
  const expiresAtMs = now + CODE_TTL_MS;
  const resendAvailableAtMs = now + RESEND_COOLDOWN_MS;
  const destination = channel === "email" ? user.email : user.phoneNumber;

  store.codes.push({
    id: randomUUID(),
    userId,
    channel,
    destination,
    codeHash: hashVerificationCode(code, userId, channel),
    attempts: 0,
    maxAttempts: CODE_MAX_ATTEMPTS,
    expiresAtMs,
    consumedAtMs: null,
    createdAtMs: now,
  });

  const delivery = await deliverVerificationCode({
    channel,
    destination,
    code,
    expiresAtIso: new Date(expiresAtMs).toISOString(),
    resendAvailableAtIso: new Date(resendAvailableAtMs).toISOString(),
  });

  return { ok: true, delivery };
}

export function verifyUserChannelCode(
  userId: string,
  channel: VerificationChannel,
  code: string
):
  | { ok: true; user: PublicUser }
  | { ok: false; status: number; message: string } {
  const store = getStore();
  const user = store.users.get(userId);
  if (!user) {
    return { ok: false, status: 404, message: "Account not found." };
  }

  if (channel === "email" && user.emailVerifiedAt) {
    return { ok: true, user: toPublicUser(user) };
  }
  if (channel === "phone" && user.phoneVerifiedAt) {
    return { ok: true, user: toPublicUser(user) };
  }

  const now = Date.now();
  const active = [...store.codes]
    .filter(
      (entry) =>
        entry.userId === userId &&
        entry.channel === channel &&
        entry.consumedAtMs === null
    )
    .sort((a, b) => b.createdAtMs - a.createdAtMs)[0];

  if (!active) {
    return {
      ok: false,
      status: 400,
      message: "No active verification code found. Please request a new code.",
    };
  }

  if (active.expiresAtMs <= now) {
    active.consumedAtMs = now;
    return {
      ok: false,
      status: 400,
      message: "That verification code expired. Request a new code.",
    };
  }

  if (active.attempts >= active.maxAttempts) {
    active.consumedAtMs = now;
    return {
      ok: false,
      status: 429,
      message: "Maximum verification attempts reached. Request a new code.",
    };
  }

  active.attempts += 1;

  if (!verifyCodeHash(code, userId, channel, active.codeHash)) {
    const remaining = active.maxAttempts - active.attempts;
    if (remaining <= 0) {
      active.consumedAtMs = now;
      return {
        ok: false,
        status: 429,
        message: "Incorrect code. Maximum attempts reached — please resend a new code.",
      };
    }
    return {
      ok: false,
      status: 400,
      message: `Incorrect code. ${remaining} attempt${remaining === 1 ? "" : "s"} remaining.`,
    };
  }

  active.consumedAtMs = now;
  const nowIso = new Date(now).toISOString();
  if (channel === "email") {
    user.emailVerifiedAt = nowIso;
  } else {
    user.phoneVerifiedAt = nowIso;
  }
  user.updatedAt = nowIso;

  return { ok: true, user: toPublicUser(user) };
}
