import type { Metadata } from "next";
import { communityConfig } from "@/config/community";
import { AuthPortal } from "@/components/AuthPortal";

export const metadata: Metadata = {
  title: "Log In",
  description: `Sign in to ${communityConfig.name}, create a new account, and verify your email and phone number.`,
};

export default function LoginPage() {
  return (
    <div className="space-y-8">
      <header className="liquid-surface mx-auto max-w-3xl rounded-3xl p-7 sm:p-9">
        <p className="liquid-chip liquid-chip-teal px-3 py-1 text-xs font-medium">
          Member Access
        </p>
        <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-text sm:text-4xl">
          Log In or Create Account
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
          Sign in with your email address or phone number, or register a new {communityConfig.name}{" "}
          account and complete email and phone verification.
        </p>
      </header>

      <AuthPortal />
    </div>
  );
}
