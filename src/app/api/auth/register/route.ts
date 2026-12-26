import type { NextRequest } from "next/server";
import { isSameOriginRequest, jsonNoStore, setSessionCookie } from "@/lib/auth/http";
import {
  createSessionForUser,
  createUserRecord,
  getPersistenceStatus,
  issueVerificationForChannel,
} from "@/lib/auth/store";
import { validateRegistrationInput } from "@/lib/auth/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  if (!isSameOriginRequest(request)) {
    return jsonNoStore({ message: "Cross-origin requests are not allowed." }, { status: 403 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return jsonNoStore({ message: "Invalid JSON request body." }, { status: 400 });
  }

  if (!body || typeof body !== "object") {
    return jsonNoStore({ message: "Invalid registration payload." }, { status: 400 });
  }

  const validation = validateRegistrationInput(body as Record<string, unknown>);
  if (!validation.ok) {
    return jsonNoStore(
      { message: validation.message, fieldErrors: validation.fieldErrors },
      { status: 400 }
    );
  }

  const created = createUserRecord(validation.data);
  if (!created.ok) {
    return jsonNoStore(
      {
        message: created.message,
        fieldErrors: { [created.field]: created.message },
      },
      { status: 409 }
    );
  }

  const [emailResult, phoneResult] = await Promise.all([
    issueVerificationForChannel(created.user.id, "email", { bypassCooldown: true }),
    issueVerificationForChannel(created.user.id, "phone", { bypassCooldown: true }),
  ]);

  const token = createSessionForUser(created.user.id);
  const response = jsonNoStore(
    {
      user: created.user,
      ...getPersistenceStatus(),
      verification: {
        email: emailResult.ok ? emailResult.delivery : undefined,
        phone: phoneResult.ok ? phoneResult.delivery : undefined,
      },
      message: "Account created. Verify your email and phone number to complete setup.",
    },
    { status: 201 }
  );

  setSessionCookie(response, token);
  return response;
}
