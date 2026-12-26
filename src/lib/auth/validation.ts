import type { LoginPayload, RegisterPayload, VerificationChannel } from "./types";

export const MIN_AGE_YEARS = 10;
export const MIN_PASSWORD_LENGTH = 8;
export const MAX_PASSWORD_LENGTH = 128;

export function normalizeEmail(raw: string): string {
  return raw.trim().toLowerCase();
}

/**
 * Normalizes phone numbers into E.164 format (+[country][number]).
 * Accepts Bangladesh local 01XXXXXXXXX numbers cleanly by expanding to +8801XXXXXXXXX.
 */
export function normalizePhoneNumber(raw: string): string | null {
  const cleaned = raw.trim().replace(/[\s\-().]/g, "");
  if (!cleaned) return null;

  let candidate = cleaned;
  if (candidate.startsWith("00")) {
    candidate = `+${candidate.slice(2)}`;
  } else if (/^01[3-9]\d{8}$/.test(candidate)) {
    candidate = `+880${candidate.slice(1)}`;
  } else if (/^8801[3-9]\d{8}$/.test(candidate)) {
    candidate = `+${candidate}`;
  } else if (!candidate.startsWith("+") && /^[1-9]\d{7,14}$/.test(candidate)) {
    candidate = `+${candidate}`;
  }

  return /^\+[1-9][0-9]{7,14}$/.test(candidate) ? candidate : null;
}

export function isValidEmail(raw: string): boolean {
  const email = normalizeEmail(raw);
  return (
    email.length >= 5 &&
    email.length <= 255 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)
  );
}

export function parseLoginIdentifier(
  raw: string
): { kind: VerificationChannel; value: string } | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;

  if (trimmed.includes("@")) {
    return isValidEmail(trimmed)
      ? { kind: "email", value: normalizeEmail(trimmed) }
      : null;
  }

  const phone = normalizePhoneNumber(trimmed);
  return phone ? { kind: "phone", value: phone } : null;
}

export function calculateAgeYears(dobIso: string, now: Date = new Date()): number | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dobIso.trim());
  if (!match) return null;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (year < 1900 || month < 1 || month > 12 || day < 1 || day > 31) {
    return null;
  }

  const checkDate = new Date(Date.UTC(year, month - 1, day));
  if (
    checkDate.getUTCFullYear() !== year ||
    checkDate.getUTCMonth() !== month - 1 ||
    checkDate.getUTCDate() !== day
  ) {
    return null;
  }

  const currentYear = now.getUTCFullYear();
  const currentMonth = now.getUTCMonth() + 1;
  const currentDay = now.getUTCDate();

  let age = currentYear - year;
  if (currentMonth < month || (currentMonth === month && currentDay < day)) {
    age -= 1;
  }
  return age;
}

export function validateRegistrationInput(
  input: Partial<RegisterPayload>
):
  | { ok: true; data: RegisterPayload }
  | { ok: false; fieldErrors: Record<string, string>; message: string } {
  const fieldErrors: Record<string, string> = {};

  const email = normalizeEmail(typeof input.email === "string" ? input.email : "");
  if (!isValidEmail(email)) {
    fieldErrors.email = "Enter a valid email address.";
  }

  const phoneRaw = typeof input.phoneNumber === "string" ? input.phoneNumber : "";
  const phoneNumber = normalizePhoneNumber(phoneRaw);
  if (!phoneNumber) {
    fieldErrors.phoneNumber =
      "Enter a valid phone number (e.g. +8801402517833 or 01402517833).";
  }

  const password = typeof input.password === "string" ? input.password : "";
  if (password.length < MIN_PASSWORD_LENGTH) {
    fieldErrors.password = `Password must be at least ${MIN_PASSWORD_LENGTH} characters.`;
  } else if (password.length > MAX_PASSWORD_LENGTH) {
    fieldErrors.password = `Password must be ${MAX_PASSWORD_LENGTH} characters or fewer.`;
  }

  const username = typeof input.username === "string" ? input.username.trim() : "";
  if (!/^[A-Za-z0-9_.-]{3,32}$/.test(username)) {
    fieldErrors.username =
      "Username must be 3–32 characters using letters, numbers, _, ., or -.";
  }

  const name = typeof input.name === "string" ? input.name.trim() : "";
  if (name.length < 2 || name.length > 64) {
    fieldErrors.name = "Full name must be between 2 and 64 characters.";
  }

  const dob = typeof input.dob === "string" ? input.dob.trim() : "";
  const age = calculateAgeYears(dob);
  if (age === null) {
    fieldErrors.dob = "Enter a valid date of birth (YYYY-MM-DD).";
  } else if (age < 0) {
    fieldErrors.dob = "Date of birth cannot be in the future.";
  } else if (age < MIN_AGE_YEARS) {
    fieldErrors.dob = `You must be at least ${MIN_AGE_YEARS} years old to create an account.`;
  }

  const address = typeof input.address === "string" ? input.address.trim() : "";
  if (address.length < 5 || address.length > 500) {
    fieldErrors.address = "Address must be between 5 and 500 characters.";
  }

  const firstError = Object.values(fieldErrors)[0];
  if (firstError || !phoneNumber) {
    return {
      ok: false,
      fieldErrors,
      message: firstError ?? "Please check the form fields and try again.",
    };
  }

  return {
    ok: true,
    data: {
      email,
      phoneNumber,
      password,
      username,
      name,
      dob,
      address,
    },
  };
}

export function validateLoginInput(
  input: Partial<LoginPayload>
):
  | { ok: true; identifier: { kind: VerificationChannel; value: string }; password: string }
  | { ok: false; message: string } {
  const parsed = parseLoginIdentifier(
    typeof input.identifier === "string" ? input.identifier : ""
  );
  if (!parsed) {
    return {
      ok: false,
      message: "Enter a valid email address or phone number.",
    };
  }

  const password = typeof input.password === "string" ? input.password : "";
  if (!password) {
    return {
      ok: false,
      message: "Enter your password.",
    };
  }

  return {
    ok: true,
    identifier: parsed,
    password,
  };
}

export function validateVerificationCode(raw: string): string | null {
  const digits = raw.trim().replace(/\s+/g, "");
  return /^\d{6}$/.test(digits) ? digits : null;
}
