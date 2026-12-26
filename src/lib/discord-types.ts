export interface DiscordSessionUser {
  id: string;
  username: string;
  globalName: string;
  avatarUrl: string;
  inGuild: boolean | null;
  guildName: string | null;
  authorizedAt: string;
}

export interface DiscordAuthMeResponse {
  user: DiscordSessionUser | null;
  oauthConfigured: boolean;
}

export interface DiscordWidgetChannel {
  id: string;
  name: string;
  position: number;
}

export interface DiscordWidgetMember {
  id: string;
  username: string;
  status: string;
  avatarUrl: string;
}

export interface DiscordServerStatus {
  ok: boolean;
  inviteUrl: string;
  inviteCode: string;
  guildId: string | null;
  name: string | null;
  description: string | null;
  iconUrl: string | null;
  onlineCount: number | null;
  memberCount: number | null;
  boostLevel: number | null;
  boostCount: number | null;
  verificationLevel: string | null;
  widgetEnabled: boolean;
  channels: DiscordWidgetChannel[];
  onlineMembers: DiscordWidgetMember[];
  fetchedAt: string;
  error?: string;
}
