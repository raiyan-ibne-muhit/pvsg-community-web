import type { Metadata } from "next";
import { Suspense } from "react";
import { communityConfig } from "@/config/community";
import { DiscordAuthPanel } from "@/components/DiscordAuthPanel";

export const metadata: Metadata = {
  title: "Sign in with Discord",
  description: `Authorize with Discord and view the live server state for ${communityConfig.name}.`,
};

export default function LoginPage() {
  return (
    <div className="space-y-8">
      <header className="liquid-surface mx-auto max-w-3xl rounded-3xl p-7 sm:p-9">
        <p className="liquid-chip liquid-chip-teal px-3 py-1 text-xs font-medium">
          Discord Connected
        </p>
        <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-text sm:text-4xl">
          Sign in with Discord
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
          Connect your Discord account to verify server membership and check live activity inside{" "}
          {communityConfig.name}.
        </p>
      </header>

      <Suspense
        fallback={
          <div className="liquid-surface mx-auto max-w-3xl rounded-3xl p-8 text-center text-sm text-muted">
            Loading Discord connection...
          </div>
        }
      >
        <DiscordAuthPanel />
      </Suspense>
    </div>
  );
}
