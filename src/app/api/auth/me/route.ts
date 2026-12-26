import type { NextRequest } from "next/server";
import { jsonNoStore, readSessionTokenFromRequest } from "@/lib/auth/http";
import { getPersistenceStatus, getUserForSessionToken } from "@/lib/auth/store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const token = readSessionTokenFromRequest(request);
  const user = getUserForSessionToken(token);

  return jsonNoStore({
    user,
    ...getPersistenceStatus(),
  });
}
