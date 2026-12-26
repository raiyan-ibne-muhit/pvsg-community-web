import type { NextRequest } from "next/server";
import { isSameOriginRequest, jsonNoStore, setSessionCookie } from "@/lib/auth/http";
import {
  authenticateUser,
  createSessionForUser,
  getPersistenceStatus,
} from "@/lib/auth/store";
import { validateLoginInput } from "@/lib/auth/validation";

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
    return jsonNoStore({ message: "Invalid login payload." }, { status: 400 });
  }

  const validation = validateLoginInput(body as Record<string, unknown>);
  if (!validation.ok) {
    return jsonNoStore({ message: validation.message }, { status: 400 });
  }

  const auth = authenticateUser(validation.identifier, validation.password);
  if (!auth.ok) {
    return jsonNoStore({ message: auth.message }, { status: auth.status });
  }

  const token = createSessionForUser(auth.user.id);
  const response = jsonNoStore({
    user: auth.user,
    ...getPersistenceStatus(),
    message: auth.user.isFullyVerified
      ? "Signed in successfully."
      : "Signed in. Please finish verifying your email and phone number.",
  });

  setSessionCookie(response, token);
  return response;
}
