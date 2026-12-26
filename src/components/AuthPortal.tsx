"use client";

import Link from "next/link";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import { CheckIcon } from "./Icons";
import type {
  AuthMeResponse,
  DeliveryStatus,
  PersistenceMode,
  PublicUser,
  VerificationChannel,
} from "@/lib/auth/types";
import {
  MIN_AGE_YEARS,
  validateLoginInput,
  validateRegistrationInput,
  validateVerificationCode,
} from "@/lib/auth/validation";

type AuthMode = "login" | "register";

const AUTH_EVENT_NAME = "pvsg-auth-change";

function notifyAuthChange() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(AUTH_EVENT_NAME));
  }
}

function getMaxDobIso(): string {
  const now = new Date();
  const maxYear = now.getFullYear() - MIN_AGE_YEARS;
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${maxYear}-${month}-${day}`;
}

export function AuthPortal() {
  const [loadingSession, setLoadingSession] = useState(true);
  const [mode, setMode] = useState<AuthMode>("login");
  const [user, setUser] = useState<PublicUser | null>(null);
  const [persistenceMode, setPersistenceMode] = useState<PersistenceMode>("preview-memory");
  const [databaseConfigured, setDatabaseConfigured] = useState(false);

  // Status feedback
  const [bannerError, setBannerError] = useState<string | null>(null);
  const [bannerMessage, setBannerMessage] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // Login form state
  const [loginIdentifier, setLoginIdentifier] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [showLoginPassword, setShowLoginPassword] = useState(false);

  // Register form state
  const [regEmail, setRegEmail] = useState("");
  const [regPhone, setRegPhone] = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [showRegPassword, setShowRegPassword] = useState(false);
  const [regUsername, setRegUsername] = useState("");
  const [regName, setRegName] = useState("");
  const [regDob, setRegDob] = useState("");
  const [regAddress, setRegAddress] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  // Verification state
  const [deliveries, setDeliveries] = useState<{
    email?: DeliveryStatus;
    phone?: DeliveryStatus;
  }>({});
  const [codes, setCodes] = useState<{ email: string; phone: string }>({
    email: "",
    phone: "",
  });
  const [verifyBusy, setVerifyBusy] = useState<VerificationChannel | null>(null);
  const [resendBusy, setResendBusy] = useState<VerificationChannel | null>(null);
  const [channelFeedback, setChannelFeedback] = useState<{
    email?: { kind: "error" | "ok"; text: string };
    phone?: { kind: "error" | "ok"; text: string };
  }>({});
  const [cooldownEnds, setCooldownEnds] = useState<{ email: number; phone: number }>({
    email: 0,
    phone: 0,
  });
  const [nowMs, setNowMs] = useState(() => Date.now());

  const maxDob = useMemo(() => getMaxDobIso(), []);

  useEffect(() => {
    let active = true;
    fetch("/api/auth/me", { cache: "no-store" })
      .then(async (res) => {
        if (!res.ok) return null;
        return (await res.json()) as AuthMeResponse;
      })
      .then((data) => {
        if (!active || !data) return;
        setUser(data.user);
        setPersistenceMode(data.persistenceMode);
        setDatabaseConfigured(data.databaseConfigured);
      })
      .catch(() => {
        // Ignore transient network errors on initial load.
      })
      .finally(() => {
        if (active) setLoadingSession(false);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (cooldownEnds.email <= Date.now() && cooldownEnds.phone <= Date.now()) {
      return;
    }
    const timer = window.setInterval(() => {
      setNowMs(Date.now());
    }, 1000);
    return () => window.clearInterval(timer);
  }, [cooldownEnds]);

  const remainingCooldown = (channel: VerificationChannel): number =>
    Math.max(0, Math.ceil((cooldownEnds[channel] - nowMs) / 1000));

  const switchMode = (next: AuthMode) => {
    setMode(next);
    setBannerError(null);
    setBannerMessage(null);
    setFieldErrors({});
  };

  const handleLoginSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setBannerError(null);
    setBannerMessage(null);

    const validation = validateLoginInput({
      identifier: loginIdentifier,
      password: loginPassword,
    });
    if (!validation.ok) {
      setBannerError(validation.message);
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          identifier: loginIdentifier,
          password: loginPassword,
        }),
      });
      const data = (await response.json()) as {
        user?: PublicUser;
        message?: string;
        persistenceMode?: PersistenceMode;
        databaseConfigured?: boolean;
      };

      if (!response.ok || !data.user) {
        setBannerError(data.message ?? "Could not sign in. Check your details and try again.");
        return;
      }

      setUser(data.user);
      if (data.persistenceMode) setPersistenceMode(data.persistenceMode);
      if (typeof data.databaseConfigured === "boolean") {
        setDatabaseConfigured(data.databaseConfigured);
      }
      setLoginPassword("");
      setBannerMessage(data.message ?? "Signed in.");
      notifyAuthChange();
    } catch {
      setBannerError("Network error while signing in. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleRegisterSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setBannerError(null);
    setBannerMessage(null);

    const validation = validateRegistrationInput({
      email: regEmail,
      phoneNumber: regPhone,
      password: regPassword,
      username: regUsername,
      name: regName,
      dob: regDob,
      address: regAddress,
    });
    if (!validation.ok) {
      setFieldErrors(validation.fieldErrors);
      setBannerError(validation.message);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);
    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validation.data),
      });
      const data = (await response.json()) as {
        user?: PublicUser;
        message?: string;
        fieldErrors?: Record<string, string>;
        persistenceMode?: PersistenceMode;
        databaseConfigured?: boolean;
        verification?: { email?: DeliveryStatus; phone?: DeliveryStatus };
      };

      if (!response.ok || !data.user) {
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        setBannerError(data.message ?? "Could not create account.");
        return;
      }

      setUser(data.user);
      if (data.persistenceMode) setPersistenceMode(data.persistenceMode);
      if (typeof data.databaseConfigured === "boolean") {
        setDatabaseConfigured(data.databaseConfigured);
      }
      if (data.verification) {
        setDeliveries(data.verification);
        const now = Date.now();
        setNowMs(now);
        setCooldownEnds({
          email: data.verification.email
            ? new Date(data.verification.email.resendAvailableAt).getTime()
            : 0,
          phone: data.verification.phone
            ? new Date(data.verification.phone.resendAvailableAt).getTime()
            : 0,
        });
      }
      setRegPassword("");
      setBannerMessage(data.message ?? "Account created. Please verify your email and phone.");
      notifyAuthChange();
    } catch {
      setBannerError("Network error while creating account. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleLogout = async () => {
    setSubmitting(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } finally {
      setUser(null);
      setDeliveries({});
      setCodes({ email: "", phone: "" });
      setChannelFeedback({});
      setBannerError(null);
      setBannerMessage("You have been signed out.");
      setMode("login");
      setSubmitting(false);
      notifyAuthChange();
    }
  };

  const handleVerify = async (channel: VerificationChannel) => {
    const cleaned = validateVerificationCode(codes[channel]);
    if (!cleaned) {
      setChannelFeedback((prev) => ({
        ...prev,
        [channel]: { kind: "error", text: "Enter the 6-digit verification code." },
      }));
      return;
    }

    setVerifyBusy(channel);
    setChannelFeedback((prev) => ({ ...prev, [channel]: undefined }));
    try {
      const response = await fetch("/api/auth/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ channel, code: cleaned }),
      });
      const data = (await response.json()) as { user?: PublicUser; message?: string };

      if (!response.ok || !data.user) {
        setChannelFeedback((prev) => ({
          ...prev,
          [channel]: { kind: "error", text: data.message ?? "Verification failed." },
        }));
        return;
      }

      setUser(data.user);
      setCodes((prev) => ({ ...prev, [channel]: "" }));
      setDeliveries((prev) => ({ ...prev, [channel]: undefined }));
      setChannelFeedback((prev) => ({
        ...prev,
        [channel]: {
          kind: "ok",
          text: data.message ?? `${channel === "email" ? "Email" : "Phone"} verified.`,
        },
      }));
      notifyAuthChange();
    } catch {
      setChannelFeedback((prev) => ({
        ...prev,
        [channel]: { kind: "error", text: "Network error while verifying code." },
      }));
    } finally {
      setVerifyBusy(null);
    }
  };

  const handleResend = async (channel: VerificationChannel) => {
    setResendBusy(channel);
    setChannelFeedback((prev) => ({ ...prev, [channel]: undefined }));
    try {
      const response = await fetch("/api/auth/resend-code", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ channel }),
      });
      const data = (await response.json()) as {
        delivery?: DeliveryStatus;
        message?: string;
        retryAfterSeconds?: number;
      };

      if (!response.ok || !data.delivery) {
        if (data.retryAfterSeconds) {
          const now = Date.now();
          setNowMs(now);
          setCooldownEnds((prev) => ({
            ...prev,
            [channel]: now + data.retryAfterSeconds! * 1000,
          }));
        }
        setChannelFeedback((prev) => ({
          ...prev,
          [channel]: { kind: "error", text: data.message ?? "Could not send a new code." },
        }));
        return;
      }

      const now = Date.now();
      setNowMs(now);
      setDeliveries((prev) => ({ ...prev, [channel]: data.delivery }));
      setCooldownEnds((prev) => ({
        ...prev,
        [channel]: new Date(data.delivery!.resendAvailableAt).getTime(),
      }));
      setChannelFeedback((prev) => ({
        ...prev,
        [channel]: { kind: "ok", text: data.message ?? "Verification code ready." },
      }));
    } catch {
      setChannelFeedback((prev) => ({
        ...prev,
        [channel]: { kind: "error", text: "Network error while requesting a new code." },
      }));
    } finally {
      setResendBusy(null);
    }
  };

  if (loadingSession) {
    return (
      <div className="liquid-surface mx-auto max-w-2xl rounded-3xl p-8 text-center">
        <p className="text-sm text-muted">Checking session...</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      {persistenceMode === "preview-memory" && !databaseConfigured ? (
        <div
          role="status"
          className="liquid-slate rounded-2xl px-5 py-3.5 text-xs leading-relaxed text-text sm:text-sm"
        >
          <strong className="font-semibold text-teal">Preview storage mode:</strong> Accounts and
          verification codes are stored in temporary server memory until{" "}
          <code className="rounded bg-bg/50 px-1.5 py-0.5 text-xs">DATABASE_URL</code>{" "}
          (Neon/PostgreSQL) is connected.
        </div>
      ) : null}

      {bannerError ? (
        <div
          role="alert"
          className="liquid-surface rounded-2xl border-teal/50 px-5 py-3.5 text-sm text-text"
        >
          <span className="font-semibold text-teal">Action needed: </span>
          {bannerError}
        </div>
      ) : null}

      {bannerMessage ? (
        <div
          role="status"
          className="liquid-slate rounded-2xl px-5 py-3.5 text-sm text-text"
        >
          {bannerMessage}
        </div>
      ) : null}

      {user ? (
        <div className="space-y-6">
          <section className="liquid-surface rounded-3xl p-6 sm:p-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`liquid-chip px-3 py-1 text-xs font-medium ${
                      user.isFullyVerified ? "liquid-chip-teal" : ""
                    }`}
                  >
                    {user.isFullyVerified ? (
                      <>
                        <CheckIcon className="h-3.5 w-3.5 text-teal" />
                        Account Verified
                      </>
                    ) : (
                      "Verification Pending"
                    )}
                  </span>
                  <span className="liquid-chip px-3 py-1 text-xs text-muted">@{user.username}</span>
                </div>
                <h2 className="mt-3 font-display text-2xl font-bold text-text">{user.name}</h2>
                <p className="mt-1 text-sm text-muted">
                  {user.email} · <span className="tabular-nums">{user.phoneNumber}</span>
                </p>
              </div>

              <button
                type="button"
                onClick={handleLogout}
                disabled={submitting}
                className="liquid-btn liquid-btn-secondary self-start rounded-full px-5 py-2.5 text-sm"
              >
                Sign Out
              </button>
            </div>

            <dl className="mt-6 grid grid-cols-1 gap-3 border-t border-text/10 pt-5 text-sm sm:grid-cols-2">
              <div className="liquid-footer-panel rounded-xl px-4 py-3">
                <dt className="text-xs text-muted">Date of Birth</dt>
                <dd className="tabular-nums mt-0.5 font-medium text-text">{user.dob}</dd>
              </div>
              <div className="liquid-footer-panel rounded-xl px-4 py-3">
                <dt className="text-xs text-muted">Address</dt>
                <dd className="mt-0.5 font-medium text-text">{user.address}</dd>
              </div>
            </dl>
          </section>

          <section aria-labelledby="verification-heading" className="space-y-4">
            <h2
              id="verification-heading"
              className="font-display text-xl font-semibold tracking-tight text-text sm:text-2xl"
            >
              Account Verification
            </h2>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {(["email", "phone"] as const).map((channel) => {
                const verified = channel === "email" ? user.emailVerified : user.phoneVerified;
                const delivery = deliveries[channel];
                const feedback = channelFeedback[channel];
                const waitSec = remainingCooldown(channel);
                const label = channel === "email" ? "Email Verification" : "Phone Verification";
                const destination = channel === "email" ? user.email : user.phoneNumber;

                return (
                  <article key={channel} className="liquid-surface flex flex-col rounded-2xl p-6">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-lg font-semibold text-text">{label}</h3>
                      <span
                        className={`liquid-chip px-2.5 py-0.5 text-xs font-medium ${
                          verified ? "liquid-chip-teal" : ""
                        }`}
                      >
                        {verified ? "Verified" : "Unverified"}
                      </span>
                    </div>

                    <p className="tabular-nums mt-2 text-xs text-muted">{destination}</p>

                    {verified ? (
                      <div className="liquid-slate mt-5 flex items-center gap-2 rounded-xl px-4 py-3 text-sm text-text">
                        <CheckIcon className="h-4 w-4 text-teal" />
                        Your {channel === "email" ? "email address" : "phone number"} is verified.
                      </div>
                    ) : (
                      <div className="mt-4 flex flex-1 flex-col justify-between gap-4">
                        {delivery?.previewCode ? (
                          <div className="liquid-slate rounded-xl p-3.5 text-xs leading-relaxed text-text">
                            <p className="font-semibold text-teal">
                              Preview Code:{" "}
                              <span className="tabular-nums tracking-widest text-text">
                                {delivery.previewCode}
                              </span>
                            </p>
                            <p className="mt-1 text-text/80">{delivery.notice}</p>
                          </div>
                        ) : delivery?.notice ? (
                          <p className="liquid-footer-panel rounded-xl p-3 text-xs text-muted">
                            {delivery.notice}
                          </p>
                        ) : null}

                        <div className="space-y-3">
                          <div>
                            <label
                              htmlFor={`verify-code-${channel}`}
                              className="block text-xs font-medium text-muted"
                            >
                              6-digit code
                            </label>
                            <input
                              id={`verify-code-${channel}`}
                              type="text"
                              inputMode="numeric"
                              autoComplete="one-time-code"
                              maxLength={6}
                              placeholder="000000"
                              value={codes[channel]}
                              onChange={(e) =>
                                setCodes((prev) => ({
                                  ...prev,
                                  [channel]: e.target.value.replace(/\D/g, "").slice(0, 6),
                                }))
                              }
                              className="liquid-input tabular-nums mt-1.5 w-full rounded-xl px-4 py-2.5 text-center text-base tracking-[0.35em]"
                            />
                          </div>

                          {feedback ? (
                            <p
                              role={feedback.kind === "error" ? "alert" : "status"}
                              className={`text-xs ${
                                feedback.kind === "error" ? "text-text font-medium" : "text-teal"
                              }`}
                            >
                              {feedback.text}
                            </p>
                          ) : null}

                          <div className="flex flex-wrap items-center gap-2">
                            <button
                              type="button"
                              onClick={() => handleVerify(channel)}
                              disabled={verifyBusy === channel}
                              className="liquid-btn liquid-btn-primary flex-1 rounded-full px-4 py-2 text-sm disabled:opacity-60"
                            >
                              {verifyBusy === channel
                                ? "Verifying..."
                                : channel === "email"
                                  ? "Verify Email"
                                  : "Verify Phone"}
                            </button>
                            <button
                              type="button"
                              onClick={() => handleResend(channel)}
                              disabled={resendBusy === channel || waitSec > 0}
                              className="liquid-btn liquid-btn-secondary rounded-full px-4 py-2 text-xs whitespace-nowrap disabled:opacity-60"
                            >
                              {resendBusy === channel
                                ? "Sending..."
                                : waitSec > 0
                                  ? `Resend in ${waitSec}s`
                                  : delivery
                                    ? "Resend Code"
                                    : "Send Code"}
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </section>

          {user.isFullyVerified ? (
            <div className="liquid-slate flex flex-wrap items-center justify-between gap-4 rounded-2xl p-6">
              <div>
                <h3 className="font-display text-lg font-semibold text-text">
                  You&apos;re all set, {user.name}.
                </h3>
                <p className="mt-1 text-sm text-text/85">
                  Both email and phone verification are complete.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Link
                  href="/events"
                  className="liquid-btn liquid-btn-primary rounded-full px-5 py-2 text-sm"
                >
                  Browse Events
                </Link>
                <Link
                  href="/tierboard"
                  className="liquid-btn liquid-btn-secondary rounded-full px-5 py-2 text-sm"
                >
                  Tier Board
                </Link>
              </div>
            </div>
          ) : null}
        </div>
      ) : (
        <section className="liquid-surface rounded-3xl p-6 sm:p-9">
          <div
            role="tablist"
            aria-label="Account access"
            className="mb-7 inline-flex w-full gap-2 rounded-full bg-bg/40 p-1.5 sm:w-auto"
          >
            <button
              type="button"
              role="tab"
              id="auth-tab-login"
              aria-selected={mode === "login"}
              aria-controls="auth-panel-login"
              onClick={() => switchMode("login")}
              className={`liquid-btn flex-1 rounded-full px-5 py-2 text-sm sm:flex-none ${
                mode === "login" ? "liquid-btn-active" : "liquid-btn-ghost"
              }`}
            >
              Log In
            </button>
            <button
              type="button"
              role="tab"
              id="auth-tab-register"
              aria-selected={mode === "register"}
              aria-controls="auth-panel-register"
              onClick={() => switchMode("register")}
              className={`liquid-btn flex-1 rounded-full px-5 py-2 text-sm sm:flex-none ${
                mode === "register" ? "liquid-btn-active" : "liquid-btn-ghost"
              }`}
            >
              Create Account
            </button>
          </div>

          {mode === "login" ? (
            <form
              id="auth-panel-login"
              role="tabpanel"
              aria-labelledby="auth-tab-login"
              onSubmit={handleLoginSubmit}
              noValidate
              className="space-y-5"
            >
              <div>
                <label
                  htmlFor="login-identifier"
                  className="block text-sm font-medium text-text"
                >
                  Email or Phone Number
                </label>
                <input
                  id="login-identifier"
                  name="identifier"
                  type="text"
                  autoComplete="username"
                  required
                  placeholder="you@example.com or +8801402517833"
                  value={loginIdentifier}
                  onChange={(e) => setLoginIdentifier(e.target.value)}
                  className="liquid-input mt-2 w-full rounded-xl px-4 py-3 text-sm"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="login-password"
                    className="block text-sm font-medium text-text"
                  >
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() => setShowLoginPassword((prev) => !prev)}
                    className="text-xs font-medium text-teal hover:underline"
                  >
                    {showLoginPassword ? "Hide" : "Show"}
                  </button>
                </div>
                <input
                  id="login-password"
                  name="password"
                  type={showLoginPassword ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  placeholder="Enter your password"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  className="liquid-input mt-2 w-full rounded-xl px-4 py-3 text-sm"
                />
              </div>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
                <button
                  type="submit"
                  disabled={submitting}
                  className="liquid-btn liquid-btn-primary w-full rounded-full px-6 py-3 text-sm sm:w-auto disabled:opacity-60"
                >
                  {submitting ? "Signing In..." : "Sign In"}
                </button>
                <button
                  type="button"
                  onClick={() => switchMode("register")}
                  className="liquid-btn liquid-btn-secondary w-full rounded-full px-6 py-3 text-sm sm:w-auto"
                >
                  Create Account
                </button>
              </div>
            </form>
          ) : (
            <form
              id="auth-panel-register"
              role="tabpanel"
              aria-labelledby="auth-tab-register"
              onSubmit={handleRegisterSubmit}
              noValidate
              className="space-y-5"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="reg-name" className="block text-sm font-medium text-text">
                    Name
                  </label>
                  <input
                    id="reg-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    placeholder="Full name"
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    aria-invalid={Boolean(fieldErrors.name)}
                    aria-describedby={fieldErrors.name ? "reg-name-error" : undefined}
                    className="liquid-input mt-2 w-full rounded-xl px-4 py-3 text-sm"
                  />
                  {fieldErrors.name ? (
                    <p id="reg-name-error" className="mt-1.5 text-xs text-teal">
                      {fieldErrors.name}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label htmlFor="reg-username" className="block text-sm font-medium text-text">
                    Username
                  </label>
                  <input
                    id="reg-username"
                    name="username"
                    type="text"
                    autoComplete="username"
                    required
                    placeholder="e.g. raiyan_m"
                    value={regUsername}
                    onChange={(e) => setRegUsername(e.target.value)}
                    aria-invalid={Boolean(fieldErrors.username)}
                    aria-describedby={fieldErrors.username ? "reg-username-error" : undefined}
                    className="liquid-input mt-2 w-full rounded-xl px-4 py-3 text-sm"
                  />
                  {fieldErrors.username ? (
                    <p id="reg-username-error" className="mt-1.5 text-xs text-teal">
                      {fieldErrors.username}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="reg-email" className="block text-sm font-medium text-text">
                    Email
                  </label>
                  <input
                    id="reg-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    placeholder="you@example.com"
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    aria-invalid={Boolean(fieldErrors.email)}
                    aria-describedby={fieldErrors.email ? "reg-email-error" : undefined}
                    className="liquid-input mt-2 w-full rounded-xl px-4 py-3 text-sm"
                  />
                  {fieldErrors.email ? (
                    <p id="reg-email-error" className="mt-1.5 text-xs text-teal">
                      {fieldErrors.email}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label htmlFor="reg-phone" className="block text-sm font-medium text-text">
                    Phone Number
                  </label>
                  <input
                    id="reg-phone"
                    name="phoneNumber"
                    type="tel"
                    autoComplete="tel"
                    required
                    placeholder="+8801402517833"
                    value={regPhone}
                    onChange={(e) => setRegPhone(e.target.value)}
                    aria-invalid={Boolean(fieldErrors.phoneNumber)}
                    aria-describedby={fieldErrors.phoneNumber ? "reg-phone-error" : "reg-phone-hint"}
                    className="liquid-input tabular-nums mt-2 w-full rounded-xl px-4 py-3 text-sm"
                  />
                  {fieldErrors.phoneNumber ? (
                    <p id="reg-phone-error" className="mt-1.5 text-xs text-teal">
                      {fieldErrors.phoneNumber}
                    </p>
                  ) : (
                    <p id="reg-phone-hint" className="mt-1.5 text-xs text-muted">
                      Include country code (Bangladesh 01XXXXXXXXX also works).
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <div className="flex items-center justify-between">
                    <label htmlFor="reg-password" className="block text-sm font-medium text-text">
                      Password
                    </label>
                    <button
                      type="button"
                      onClick={() => setShowRegPassword((prev) => !prev)}
                      className="text-xs font-medium text-teal hover:underline"
                    >
                      {showRegPassword ? "Hide" : "Show"}
                    </button>
                  </div>
                  <input
                    id="reg-password"
                    name="password"
                    type={showRegPassword ? "text" : "password"}
                    autoComplete="new-password"
                    required
                    minLength={8}
                    placeholder="At least 8 characters"
                    value={regPassword}
                    onChange={(e) => setRegPassword(e.target.value)}
                    aria-invalid={Boolean(fieldErrors.password)}
                    aria-describedby={fieldErrors.password ? "reg-password-error" : undefined}
                    className="liquid-input mt-2 w-full rounded-xl px-4 py-3 text-sm"
                  />
                  {fieldErrors.password ? (
                    <p id="reg-password-error" className="mt-1.5 text-xs text-teal">
                      {fieldErrors.password}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label htmlFor="reg-dob" className="block text-sm font-medium text-text">
                    Date of Birth (DOB)
                  </label>
                  <input
                    id="reg-dob"
                    name="dob"
                    type="date"
                    autoComplete="bday"
                    required
                    min="1900-01-01"
                    max={maxDob}
                    value={regDob}
                    onChange={(e) => setRegDob(e.target.value)}
                    aria-invalid={Boolean(fieldErrors.dob)}
                    aria-describedby={fieldErrors.dob ? "reg-dob-error" : "reg-dob-hint"}
                    className="liquid-input tabular-nums mt-2 w-full rounded-xl px-4 py-3 text-sm"
                  />
                  {fieldErrors.dob ? (
                    <p id="reg-dob-error" className="mt-1.5 text-xs text-teal">
                      {fieldErrors.dob}
                    </p>
                  ) : (
                    <p id="reg-dob-hint" className="mt-1.5 text-xs text-muted">
                      Must be at least {MIN_AGE_YEARS} years old.
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="reg-address" className="block text-sm font-medium text-text">
                  Address
                </label>
                <textarea
                  id="reg-address"
                  name="address"
                  rows={3}
                  autoComplete="street-address"
                  required
                  placeholder="Street, city, postal code"
                  value={regAddress}
                  onChange={(e) => setRegAddress(e.target.value)}
                  aria-invalid={Boolean(fieldErrors.address)}
                  aria-describedby={fieldErrors.address ? "reg-address-error" : undefined}
                  className="liquid-input mt-2 w-full resize-y rounded-xl px-4 py-3 text-sm"
                />
                {fieldErrors.address ? (
                  <p id="reg-address-error" className="mt-1.5 text-xs text-teal">
                    {fieldErrors.address}
                  </p>
                ) : null}
              </div>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
                <button
                  type="submit"
                  disabled={submitting}
                  className="liquid-btn liquid-btn-primary w-full rounded-full px-6 py-3 text-sm sm:w-auto disabled:opacity-60"
                >
                  {submitting ? "Creating Account..." : "Create Account"}
                </button>
                <button
                  type="button"
                  onClick={() => switchMode("login")}
                  className="liquid-btn liquid-btn-ghost w-full rounded-full px-6 py-3 text-sm text-text sm:w-auto"
                >
                  Already have an account? Log In
                </button>
              </div>
            </form>
          )}
        </section>
      )}
    </div>
  );
}
