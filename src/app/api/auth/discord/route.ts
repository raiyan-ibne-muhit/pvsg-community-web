import { NextResponse, type NextRequest } from "next/server";
import {
  DISCORD_STATE_COOKIE,
  DISCORD_STATE_TTL_SECONDS,
  buildDiscordAuthorizeUrl,
  generateOAuthState,
  getDiscordClientConfig,
  getDiscordRedirectUri,
  getRequestOrigin,
  isHttpsRequest,
} from "@/lib/discord";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const origin = getRequestOrigin(request);
  const config = getDiscordClientConfig();

  if (!config) {
    return NextResponse.redirect(`${origin}/login?error=not_configured`, {
      status: 302,
      headers: {
        "Cache-Control": "no-store, private, max-age=0",
        "Netlify-CDN-Cache-Control": "no-store",
      },
    });
  }

  const state = generateOAuthState();
  const redirectUri = getDiscordRedirectUri(request);
  const authorizeUrl = buildDiscordAuthorizeUrl({
    clientId: config.clientId,
    redirectUri,
    state,
  });

  const response = NextResponse.redirect(authorizeUrl, {
    status: 302,
    headers: {
      "Cache-Control": "no-store, private, max-age=0",
      "Netlify-CDN-Cache-Control": "no-store",
    },
  });

  response.cookies.set(DISCORD_STATE_COOKIE, state, {
    httpOnly: true,
    sameSite: "lax",
    secure: isHttpsRequest(request),
    path: "/",
    maxAge: DISCORD_STATE_TTL_SECONDS,
  });

  return response;
}
