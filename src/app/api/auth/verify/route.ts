import type { NextRequest } from "next/server";
import {
  isSameOriginRequest,
  jsonNoStore,
  readSessionTokenFromRequest,
} from "@/lib/auth/http";
import {
  getPersistenceStatus,
  getUserForSessionToken,
  verifyUserChannelCode,
} from "@/lib/auth/store";
import type { VerificationChannel } from "@/lib/auth/types";
import { validateVerificationCode } from "@/lib/auth/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  if (!isSameOriginRequest(request)) {
    return jsonNoStore({ message: "Cross-origin requests are not allowed." }, { status: 403 });
  }

  const user = getUserForSessionToken(readSessionTokenFromRequest(request));
  if (!user) {
    return jsonNoStore({ message: "Sign in to verify your account." }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return jsonNoStore({ message: "Invalid JSON request body." }, { status: 400 });
  }

  const payload = (body && typeof body === "object" ? body : {}) as {
    channel?: unknown;
    code?: unknown;
  };

  if (payload.channel !== "email" && payload.channel !== "phone") {
    return jsonNoStore({ message: "Select email or phone verification." }, { status: 400 });
  }

  const channel: VerificationChannel = payload.channel;
  const code = validateVerificationCode(typeof payload.code === "string" ? payload.code : "");
  if (!code) {
    return jsonNoStore({ message: "Enter the 6-digit verification code." }, { status: 400 });
  }

  const result = verifyUserChannelCode(user.id, channel, code);
  if (!result.ok) {
    return jsonNoStore({ message: result.message }, { status: result.status });
  }

  return jsonNoStore({
    user: result.user,
    ...getPersistenceStatus(),
    message:
      channel === "email"
        ? "Email address verified."
        : "Phone number verified.",
  });
}
