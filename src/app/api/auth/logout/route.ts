import type { NextRequest } from "next/server";
import {
  clearSessionCookie,
  isSameOriginRequest,
  jsonNoStore,
  readSessionTokenFromRequest,
} from "@/lib/auth/http";
import { revokeSessionToken } from "@/lib/auth/store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  if (!isSameOriginRequest(request)) {
    return jsonNoStore({ message: "Cross-origin requests are not allowed." }, { status: 403 });
  }

  const token = readSessionTokenFromRequest(request);
  revokeSessionToken(token);

  const response = jsonNoStore({ message: "Signed out." });
  clearSessionCookie(response);
  return response;
}
