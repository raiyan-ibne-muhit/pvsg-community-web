import type { NextRequest } from "next/server";
import {
  DISCORD_SESSION_COOKIE,
  isHttpsRequest,
  isSameOriginRequest,
  noStoreJson,
} from "@/lib/discord";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  if (!isSameOriginRequest(request)) {
    return noStoreJson({ message: "Cross-origin requests are not allowed." }, { status: 403 });
  }

  const response = noStoreJson({ message: "Signed out of Discord session." });
  response.cookies.set(DISCORD_SESSION_COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: isHttpsRequest(request),
    path: "/",
    maxAge: 0,
  });
  return response;
}
