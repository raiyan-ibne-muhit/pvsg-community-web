import { NextResponse, type NextRequest } from "next/server";
import { signSessionCookie, verifySignedSessionCookie } from "./crypto";

export const SESSION_COOKIE_NAME = "pvsg_session";
export const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7;

export const NO_STORE_HEADERS = {
  "Cache-Control": "no-store, private, max-age=0",
  "Netlify-CDN-Cache-Control": "no-store",
} as const;

export function jsonNoStore<T>(body: T, init?: ResponseInit): NextResponse<T> {
  const headers = new Headers(init?.headers);
  headers.set("Cache-Control", NO_STORE_HEADERS["Cache-Control"]);
  headers.set("Netlify-CDN-Cache-Control", NO_STORE_HEADERS["Netlify-CDN-Cache-Control"]);
  return NextResponse.json(body, { ...init, headers });
}

export function setSessionCookie(response: NextResponse, token: string): void {
  response.cookies.set(SESSION_COOKIE_NAME, signSessionCookie(token), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  });
}

export function clearSessionCookie(response: NextResponse): void {
  response.cookies.set(SESSION_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
}

export function readSessionTokenFromRequest(request: NextRequest): string | null {
  const rawCookie = request.cookies.get(SESSION_COOKIE_NAME)?.value;
  return verifySignedSessionCookie(rawCookie);
}

/**
 * Lightweight same-origin CSRF check for state-changing auth requests.
 */
export function isSameOriginRequest(request: NextRequest): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true;

  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (!host) return false;

  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}
