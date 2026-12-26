import { createHash, createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import { communityConfig } from "@/config/community";
import type {
  DiscordServerStatus,
  DiscordSessionUser,
  DiscordWidgetChannel,
  DiscordWidgetMember,
} from "./discord-types";

export const DISCORD_SESSION_COOKIE = "pvsg_discord_session";
export const DISCORD_STATE_COOKIE = "pvsg_discord_oauth_state";
export const DISCORD_SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days
export const DISCORD_STATE_TTL_SECONDS = 60 * 10; // 10 minutes

const VERIFICATION_LABELS: Record<number, string> = {
  0: "None",
  1: "Low",
  2: "Medium",
  3: "High",
  4: "Highest",
};

interface SignedSessionPayload extends DiscordSessionUser {
  exp: number;
}

export function extractInviteCode(inviteUrl: string): string {
  const trimmed = inviteUrl.trim();
  try {
    const parsed = new URL(trimmed);
    const segment = parsed.pathname.split("/").filter(Boolean).pop();
    if (segment) return segment;
  } catch {
    // Fallback to raw code if not a full URL
  }
  return trimmed.replace(/^\/+/, "");
}

export function getDiscordClientConfig(): {
  clientId: string;
  clientSecret: string;
} | null {
  const clientId = process.env.DISCORD_CLIENT_ID?.trim();
  const clientSecret = process.env.DISCORD_CLIENT_SECRET?.trim();
  if (!clientId || !clientSecret) return null;
  return { clientId, clientSecret };
}

export function isDiscordOAuthConfigured(): boolean {
  return getDiscordClientConfig() !== null;
}

function getSessionSigningKey(): Buffer | null {
  const explicit = process.env.AUTH_SESSION_SECRET?.trim();
  if (explicit && explicit.length >= 16) {
    return createHash("sha256").update(`pvsg-discord-session-v1:${explicit}`).digest();
  }
  const clientSecret = process.env.DISCORD_CLIENT_SECRET?.trim();
  if (clientSecret) {
    return createHash("sha256").update(`pvsg-discord-session-v1:${clientSecret}`).digest();
  }
  return null;
}

export function getRequestOrigin(request: NextRequest): string {
  const forwardedProto = request.headers.get("x-forwarded-proto")?.split(",")[0]?.trim();
  const forwardedHost = request.headers.get("x-forwarded-host")?.split(",")[0]?.trim();
  const host = forwardedHost ?? request.headers.get("host");
  const protocol =
    forwardedProto || (request.nextUrl.protocol === "https:" ? "https" : "http");
  if (host) {
    return `${protocol}://${host}`;
  }
  return request.nextUrl.origin;
}

export function isHttpsRequest(request: NextRequest): boolean {
  const forwardedProto = request.headers.get("x-forwarded-proto")?.split(",")[0]?.trim();
  if (forwardedProto) return forwardedProto === "https";
  return request.nextUrl.protocol === "https:";
}

export function getDiscordRedirectUri(request: NextRequest): string {
  const configured = process.env.DISCORD_REDIRECT_URI?.trim();
  if (configured) return configured;
  return `${getRequestOrigin(request)}/api/auth/discord/callback`;
}

export function isSameOriginRequest(request: NextRequest): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  const host =
    request.headers.get("x-forwarded-host")?.split(",")[0]?.trim() ??
    request.headers.get("host");
  if (!host) return false;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

export function noStoreJson<T>(body: T, init?: ResponseInit): NextResponse<T> {
  const headers = new Headers(init?.headers);
  headers.set("Cache-Control", "no-store, private, max-age=0");
  headers.set("Netlify-CDN-Cache-Control", "no-store");
  return NextResponse.json(body, { ...init, headers });
}

export function generateOAuthState(): string {
  return randomBytes(32).toString("base64url");
}

export function safeEqualStrings(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return timingSafeEqual(bufA, bufB);
}

export function signDiscordSession(user: DiscordSessionUser): string | null {
  const key = getSessionSigningKey();
  if (!key) return null;

  const payload: SignedSessionPayload = {
    ...user,
    exp: Date.now() + DISCORD_SESSION_TTL_SECONDS * 1000,
  };
  const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  const signature = createHmac("sha256", key).update(encoded).digest("base64url");
  return `${encoded}.${signature}`;
}

export function readDiscordSessionFromRequest(
  request: NextRequest
): DiscordSessionUser | null {
  const raw = request.cookies.get(DISCORD_SESSION_COOKIE)?.value;
  const key = getSessionSigningKey();
  if (!raw || !key) return null;

  const dot = raw.lastIndexOf(".");
  if (dot <= 0 || dot >= raw.length - 1) return null;

  const encoded = raw.slice(0, dot);
  const providedSig = raw.slice(dot + 1);
  const expectedSig = createHmac("sha256", key).update(encoded).digest("base64url");

  if (!safeEqualStrings(providedSig, expectedSig)) {
    return null;
  }

  try {
    const parsed = JSON.parse(
      Buffer.from(encoded, "base64url").toString("utf8")
    ) as SignedSessionPayload;
    if (!parsed || typeof parsed.id !== "string" || typeof parsed.exp !== "number") {
      return null;
    }
    if (parsed.exp <= Date.now()) {
      return null;
    }
    return {
      id: parsed.id,
      username: parsed.username,
      globalName: parsed.globalName,
      avatarUrl: parsed.avatarUrl,
      inGuild: parsed.inGuild,
      guildName: parsed.guildName,
      authorizedAt: parsed.authorizedAt,
    };
  } catch {
    return null;
  }
}

export function buildDiscordAuthorizeUrl(params: {
  clientId: string;
  redirectUri: string;
  state: string;
}): string {
  const query = new URLSearchParams({
    client_id: params.clientId,
    response_type: "code",
    redirect_uri: params.redirectUri,
    scope: "identify guilds",
    state: params.state,
    prompt: "consent",
  });
  return `https://discord.com/oauth2/authorize?${query.toString()}`;
}

function buildUserAvatarUrl(user: {
  id: string;
  avatar?: string | null;
  discriminator?: string;
}): string {
  if (user.avatar) {
    const ext = user.avatar.startsWith("a_") ? "gif" : "png";
    return `https://cdn.discordapp.com/avatars/${user.id}/${user.avatar}.${ext}?size=128`;
  }
  try {
    if (!user.discriminator || user.discriminator === "0") {
      const idx = (BigInt(user.id) >> BigInt(22)) % BigInt(6);
      return `https://cdn.discordapp.com/embed/avatars/${idx.toString()}.png`;
    }
    const idx = Number(user.discriminator) % 5;
    return `https://cdn.discordapp.com/embed/avatars/${idx}.png`;
  } catch {
    return "https://cdn.discordapp.com/embed/avatars/0.png";
  }
}

function buildGuildIconUrl(guildId: string, iconHash: string | null | undefined): string | null {
  if (!iconHash) return null;
  const ext = iconHash.startsWith("a_") ? "gif" : "png";
  return `https://cdn.discordapp.com/icons/${guildId}/${iconHash}.${ext}?size=128`;
}

export async function exchangeDiscordCode(
  code: string,
  redirectUri: string
): Promise<string | null> {
  const config = getDiscordClientConfig();
  if (!config) return null;

  const body = new URLSearchParams({
    client_id: config.clientId,
    client_secret: config.clientSecret,
    grant_type: "authorization_code",
    code,
    redirect_uri: redirectUri,
  });

  const response = await fetch("https://discord.com/api/v10/oauth2/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: body.toString(),
    cache: "no-store",
    signal: AbortSignal.timeout(8000),
  });

  if (!response.ok) return null;
  const data = (await response.json()) as { access_token?: unknown };
  return typeof data.access_token === "string" ? data.access_token : null;
}

export async function fetchAuthorizedDiscordUser(params: {
  accessToken: string;
  targetGuildId: string | null;
  fallbackGuildName: string | null;
}): Promise<DiscordSessionUser | null> {
  const headers = { Authorization: `Bearer ${params.accessToken}` };

  const [userRes, guildsRes] = await Promise.all([
    fetch("https://discord.com/api/v10/users/@me", {
      headers,
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    }),
    fetch("https://discord.com/api/v10/users/@me/guilds", {
      headers,
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    }).catch(() => null),
  ]);

  if (!userRes.ok) return null;

  const rawUser = (await userRes.json()) as {
    id: string;
    username: string;
    global_name?: string | null;
    avatar?: string | null;
    discriminator?: string;
  };

  let inGuild: boolean | null = null;
  let guildName: string | null = params.fallbackGuildName;

  if (params.targetGuildId && guildsRes && guildsRes.ok) {
    const guilds = (await guildsRes.json()) as Array<{ id: string; name: string }>;
    if (Array.isArray(guilds)) {
      const match = guilds.find((guild) => guild.id === params.targetGuildId);
      inGuild = Boolean(match);
      if (match?.name) guildName = match.name;
    }
  }

  return {
    id: rawUser.id,
    username: rawUser.username,
    globalName: rawUser.global_name?.trim() || rawUser.username,
    avatarUrl: buildUserAvatarUrl(rawUser),
    inGuild,
    guildName,
    authorizedAt: new Date().toISOString(),
  };
}

export async function fetchDiscordServerStatus(): Promise<DiscordServerStatus> {
  const inviteUrl = communityConfig.discordInviteUrl;
  const inviteCode = extractInviteCode(inviteUrl);
  const fetchedAt = new Date().toISOString();

  const emptyFailure = (error: string): DiscordServerStatus => ({
    ok: false,
    inviteUrl,
    inviteCode,
    guildId: process.env.DISCORD_GUILD_ID?.trim() || null,
    name: null,
    description: null,
    iconUrl: null,
    onlineCount: null,
    memberCount: null,
    boostLevel: null,
    boostCount: null,
    verificationLevel: null,
    widgetEnabled: false,
    channels: [],
    onlineMembers: [],
    fetchedAt,
    error,
  });

  try {
    const inviteRes = await fetch(
      `https://discord.com/api/v10/invites/${encodeURIComponent(inviteCode)}?with_counts=true&with_expiration=true`,
      {
        headers: { Accept: "application/json" },
        cache: "no-store",
        signal: AbortSignal.timeout(6000),
      }
    );

    if (!inviteRes.ok) {
      return emptyFailure(
        inviteRes.status === 404
          ? "The configured Discord invite link is expired or invalid."
          : `Discord API returned HTTP ${inviteRes.status}.`
      );
    }

    const invite = (await inviteRes.json()) as {
      guild?: {
        id: string;
        name: string;
        description?: string | null;
        icon?: string | null;
        premium_tier?: number;
        premium_subscription_count?: number;
        verification_level?: number;
      };
      approximate_member_count?: number;
      approximate_presence_count?: number;
    };

    const guild = invite.guild;
    const guildId = process.env.DISCORD_GUILD_ID?.trim() || guild?.id || null;

    let widgetEnabled = false;
    let channels: DiscordWidgetChannel[] = [];
    let onlineMembers: DiscordWidgetMember[] = [];
    let widgetOnlineCount: number | null = null;

    if (guildId) {
      try {
        const widgetRes = await fetch(
          `https://discord.com/api/guilds/${encodeURIComponent(guildId)}/widget.json`,
          {
            headers: { Accept: "application/json" },
            cache: "no-store",
            signal: AbortSignal.timeout(4000),
          }
        );
        if (widgetRes.ok) {
          const widget = (await widgetRes.json()) as {
            presence_count?: number;
            channels?: Array<{ id: string; name: string; position: number }>;
            members?: Array<{
              id: string;
              username: string;
              status: string;
              avatar_url?: string;
            }>;
          };
          widgetEnabled = true;
          if (typeof widget.presence_count === "number") {
            widgetOnlineCount = widget.presence_count;
          }
          if (Array.isArray(widget.channels)) {
            channels = widget.channels
              .slice()
              .sort((a, b) => a.position - b.position)
              .slice(0, 6);
          }
          if (Array.isArray(widget.members)) {
            onlineMembers = widget.members.slice(0, 12).map((member) => ({
              id: member.id,
              username: member.username,
              status: member.status,
              avatarUrl:
                member.avatar_url || "https://cdn.discordapp.com/embed/avatars/0.png",
            }));
          }
        }
      } catch {
        // Server Widget is optional; invite API counts still power live status.
      }
    }

    const levelNum = guild?.verification_level;
    return {
      ok: true,
      inviteUrl,
      inviteCode,
      guildId,
      name: guild?.name ?? null,
      description: guild?.description ?? null,
      iconUrl: guild?.id ? buildGuildIconUrl(guild.id, guild.icon) : null,
      onlineCount:
        typeof invite.approximate_presence_count === "number"
          ? invite.approximate_presence_count
          : widgetOnlineCount,
      memberCount:
        typeof invite.approximate_member_count === "number"
          ? invite.approximate_member_count
          : null,
      boostLevel: typeof guild?.premium_tier === "number" ? guild.premium_tier : null,
      boostCount:
        typeof guild?.premium_subscription_count === "number"
          ? guild.premium_subscription_count
          : null,
      verificationLevel:
        typeof levelNum === "number" ? (VERIFICATION_LABELS[levelNum] ?? null) : null,
      widgetEnabled,
      channels,
      onlineMembers,
      fetchedAt,
    };
  } catch {
    return emptyFailure("Unable to reach Discord right now to load live server state.");
  }
}
