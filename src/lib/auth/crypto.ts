import {
  createHash,
  createHmac,
  randomBytes,
  randomInt,
  scryptSync,
  timingSafeEqual,
} from "node:crypto";
import type { VerificationChannel } from "./types";

const globalCryptoState = globalThis as typeof globalThis & {
  __pvsgSessionSecret?: string;
  __pvsgCodePepper?: string;
};

function getSessionSecret(): string {
  const configured = process.env.AUTH_SESSION_SECRET?.trim();
  if (configured && configured.length >= 16) {
    return configured;
  }
  if (!globalCryptoState.__pvsgSessionSecret) {
    globalCryptoState.__pvsgSessionSecret = randomBytes(32).toString("hex");
  }
  return globalCryptoState.__pvsgSessionSecret;
}

function getCodePepper(): string {
  const configured = process.env.AUTH_CODE_PEPPER?.trim();
  if (configured && configured.length >= 16) {
    return configured;
  }
  if (!globalCryptoState.__pvsgCodePepper) {
    globalCryptoState.__pvsgCodePepper = randomBytes(32).toString("hex");
  }
  return globalCryptoState.__pvsgCodePepper;
}

export function hashPassword(password: string): string {
  const salt = randomBytes(16).toString("hex");
  const derived = scryptSync(password, salt, 64, {
    N: 16384,
    r: 8,
    p: 1,
  }).toString("hex");
  return `scrypt$${salt}$${derived}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  const parts = storedHash.split("$");
  if (parts.length !== 3 || parts[0] !== "scrypt") {
    return false;
  }
  const [, salt, expectedHex] = parts;
  if (!salt || !expectedHex) {
    return false;
  }
  const expected = Buffer.from(expectedHex, "hex");
  const actual = scryptSync(password, salt, expected.length, {
    N: 16384,
    r: 8,
    p: 1,
  });
  return expected.length === actual.length && timingSafeEqual(expected, actual);
}

export function generateVerificationCode(): string {
  return String(randomInt(100000, 1000000));
}

export function hashVerificationCode(
  code: string,
  userId: string,
  channel: VerificationChannel
): string {
  return createHmac("sha256", getCodePepper())
    .update(`${userId}:${channel}:${code}`)
    .digest("hex");
}

export function verifyCodeHash(
  candidateCode: string,
  userId: string,
  channel: VerificationChannel,
  storedHash: string
): boolean {
  const actualHex = hashVerificationCode(candidateCode, userId, channel);
  const actual = Buffer.from(actualHex, "hex");
  const expected = Buffer.from(storedHash, "hex");
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}

export function generateSessionToken(): string {
  return randomBytes(32).toString("base64url");
}

export function hashSessionToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

export function signSessionCookie(token: string): string {
  const signature = createHmac("sha256", getSessionSecret())
    .update(token)
    .digest("base64url");
  return `${token}.${signature}`;
}

export function verifySignedSessionCookie(rawValue: string | undefined): string | null {
  if (!rawValue) return null;
  const separator = rawValue.lastIndexOf(".");
  if (separator <= 0 || separator >= rawValue.length - 1) return null;

  const token = rawValue.slice(0, separator);
  const providedSig = rawValue.slice(separator + 1);
  const expectedSig = createHmac("sha256", getSessionSecret())
    .update(token)
    .digest("base64url");

  const providedBuf = Buffer.from(providedSig);
  const expectedBuf = Buffer.from(expectedSig);
  if (providedBuf.length !== expectedBuf.length) {
    return null;
  }
  return timingSafeEqual(providedBuf, expectedBuf) ? token : null;
}
