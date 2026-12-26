import type { NextRequest } from "next/server";
import {
  isSameOriginRequest,
  jsonNoStore,
  readSessionTokenFromRequest,
} from "@/lib/auth/http";
import {
  getPersistenceStatus,
  getUserForSessionToken,
  issueVerificationForChannel,
} from "@/lib/auth/store";
import type { VerificationChannel } from "@/lib/auth/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  if (!isSameOriginRequest(request)) {
    return jsonNoStore({ message: "Cross-origin requests are not allowed." }, { status: 403 });
  }

  const user = getUserForSessionToken(readSessionTokenFromRequest(request));
  if (!user) {
    return jsonNoStore({ message: "Sign in to request a verification code." }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return jsonNoStore({ message: "Invalid JSON request body." }, { status: 400 });
  }

  const payload = (body && typeof body === "object" ? body : {}) as {
    channel?: unknown;
  };

  if (payload.channel !== "email" && payload.channel !== "phone") {
    return jsonNoStore({ message: "Select email or phone verification." }, { status: 400 });
  }

  const channel: VerificationChannel = payload.channel;
  const result = await issueVerificationForChannel(user.id, channel);
  if (!result.ok) {
    return jsonNoStore(
      {
        message: result.message,
        retryAfterSeconds: result.retryAfterSeconds,
      },
      { status: result.status }
    );
  }

  return jsonNoStore({
    delivery: result.delivery,
    ...getPersistenceStatus(),
    message:
      result.delivery.mode === "preview"
        ? `Preview ${channel} verification code generated.`
        : `New verification code sent to your ${channel}.`,
  });
}
