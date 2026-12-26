import type { NextRequest } from "next/server";
import {
  isDiscordOAuthConfigured,
  noStoreJson,
  readDiscordSessionFromRequest,
} from "@/lib/discord";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const user = readDiscordSessionFromRequest(request);
  return noStoreJson({
    user,
    oauthConfigured: isDiscordOAuthConfigured(),
  });
}
