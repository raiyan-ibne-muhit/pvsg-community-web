import { NextResponse } from "next/server";
import { fetchDiscordServerStatus } from "@/lib/discord";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const status = await fetchDiscordServerStatus();
  const headers = new Headers();

  if (status.ok) {
    headers.set("Cache-Control", "public, max-age=30");
    headers.set(
      "Netlify-CDN-Cache-Control",
      "public, durable, s-maxage=60, stale-while-revalidate=120"
    );
    headers.set("Netlify-Cache-Tag", "discord-status");
  } else {
    headers.set("Cache-Control", "no-store, max-age=0");
    headers.set("Netlify-CDN-Cache-Control", "no-store");
  }

  return NextResponse.json(status, {
    status: status.ok ? 200 : 502,
    headers,
  });
}
