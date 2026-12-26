import { NextResponse, type NextRequest } from "next/server";
import {
  DISCORD_SESSION_COOKIE,
  DISCORD_SESSION_TTL_SECONDS,
  DISCORD_STATE_COOKIE,
  exchangeDiscordCode,
  fetchAuthorizedDiscordUser,
  fetchDiscordServerStatus,
  getDiscordRedirectUri,
  getRequestOrigin,
  isDiscordOAuthConfigured,
  isHttpsRequest,
  safeEqualStrings,
  signDiscordSession,
} from "@/lib/discord";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function redirectWithNoStore(url: string, secure: boolean): NextResponse {
  const response = NextResponse.redirect(url, {
    status: 302,
    headers: {
      "Cache-Control": "no-store, private, max-age=0",
      "Netlify-CDN-Cache-Control": "no-store",
    },
  });
  response.cookies.set(DISCORD_STATE_COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    secure,
    path: "/",
    maxAge: 0,
  });
  return response;
}

export async function GET(request: NextRequest) {
  const origin = getRequestOrigin(request);
  const secure = isHttpsRequest(request);

  if (!isDiscordOAuthConfigured()) {
    return redirectWithNoStore(`${origin}/login?error=not_configured`, secure);
  }

  const oauthError = request.nextUrl.searchParams.get("error");
  if (oauthError) {
    const code = oauthError === "access_denied" ? "access_denied" : "oauth_error";
    return redirectWithNoStore(`${origin}/login?error=${code}`, secure);
  }

  const code = request.nextUrl.searchParams.get("code");
  const state = request.nextUrl.searchParams.get("state");
  const expectedState = request.cookies.get(DISCORD_STATE_COOKIE)?.value;

  if (!code || !state || !expectedState || !safeEqualStrings(state, expectedState)) {
    return redirectWithNoStore(`${origin}/login?error=invalid_state`, secure);
  }

  try {
    const redirectUri = getDiscordRedirectUri(request);
    const accessToken = await exchangeDiscordCode(code, redirectUri);
    if (!accessToken) {
      return redirectWithNoStore(`${origin}/login?error=token_exchange_failed`, secure);
    }

    const serverStatus = await fetchDiscordServerStatus();
    const user = await fetchAuthorizedDiscordUser({
      accessToken,
      targetGuildId: process.env.DISCORD_GUILD_ID?.trim() || serverStatus.guildId,
      fallbackGuildName: serverStatus.name,
    });

    if (!user) {
      return redirectWithNoStore(`${origin}/login?error=profile_fetch_failed`, secure);
    }

    const signed = signDiscordSession(user);
    if (!signed) {
      return redirectWithNoStore(`${origin}/login?error=not_configured`, secure);
    }

    const response = redirectWithNoStore(`${origin}/login?connected=1`, secure);
    response.cookies.set(DISCORD_SESSION_COOKIE, signed, {
      httpOnly: true,
      sameSite: "lax",
      secure,
      path: "/",
      maxAge: DISCORD_SESSION_TTL_SECONDS,
    });
    return response;
  } catch {
    return redirectWithNoStore(`${origin}/login?error=oauth_error`, secure);
  }
}
