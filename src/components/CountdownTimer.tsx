"use client";

import { useEffect, useState } from "react";
import { computeCountdown, type CountdownParts } from "@/lib/date";

interface CountdownTimerProps {
  startTimeIso: string;
  durationMinutes: number;
  variant?: "panel" | "compact";
}

export function CountdownTimer({
  startTimeIso,
  durationMinutes,
  variant = "panel",
}: CountdownTimerProps) {
  const [countdown, setCountdown] = useState<CountdownParts | null>(null);

  useEffect(() => {
    const update = () => {
      setCountdown(computeCountdown(startTimeIso, durationMinutes, Date.now()));
    };
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, [startTimeIso, durationMinutes]);

  if (countdown?.state === "live") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="inline-flex items-center gap-2 rounded-md border border-teal-border bg-teal-soft px-3 py-1.5 font-mono text-xs font-semibold tracking-wider text-teal uppercase"
      >
        <span className="h-2 w-2 rounded-full bg-teal" aria-hidden="true" />
        Live now — match in progress
      </div>
    );
  }

  if (countdown?.state === "completed") {
    return (
      <div className="inline-flex items-center rounded-md border border-border-strong bg-surface-inset px-3 py-1.5 font-mono text-xs font-medium tracking-wider text-muted uppercase">
        Event started
      </div>
    );
  }

  const days = countdown?.days ?? "--";
  const hours = countdown?.hours ?? "--";
  const minutes = countdown?.minutes ?? "--";
  const seconds = countdown?.seconds ?? "--";

  if (variant === "compact") {
    return (
      <span
        aria-label={
          countdown
            ? `Starts in ${Number(days)} days ${Number(hours)} hours ${Number(minutes)} minutes`
            : "Countdown loading"
        }
        className="font-mono text-xs font-medium text-teal tabular-nums"
      >
        {days}d {hours}h {minutes}m {seconds}s
      </span>
    );
  }

  const units = [
    { label: "Days", value: days },
    { label: "Hours", value: hours },
    { label: "Mins", value: minutes },
    { label: "Secs", value: seconds },
  ];

  return (
    <div
      role="timer"
      aria-label={
        countdown
          ? `Time until match: ${Number(days)} days, ${Number(hours)} hours, ${Number(minutes)} minutes, ${Number(seconds)} seconds`
          : "Match countdown"
      }
      className="grid grid-cols-4 gap-2 sm:gap-3"
    >
      {units.map((unit) => (
        <div
          key={unit.label}
          className="rounded-lg border border-border bg-surface-inset px-2 py-2.5 text-center sm:px-3 sm:py-3"
        >
          <div className="font-mono text-xl font-semibold leading-none text-text tabular-nums sm:text-2xl">
            {unit.value}
          </div>
          <div className="mt-1.5 font-mono text-[10px] tracking-[0.12em] text-muted uppercase">
            {unit.label}
          </div>
        </div>
      ))}
    </div>
  );
}
