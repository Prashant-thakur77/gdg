"use client";

import { useEffect, useState } from "react";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Live countdown to `startsAt`. Shows "Happening now" during the event and a
 * wrap-up line after `endsAt`. Renders placeholders until mounted so the
 * statically built HTML never shows a stale time.
 */
export function Countdown({
  name,
  startsAt,
  endsAt,
}: {
  name: string;
  startsAt: string;
  endsAt: string;
}) {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const start = Date.parse(startsAt);
  const end = Date.parse(endsAt);

  if (now !== null && now >= end) {
    return <p className="text-sm text-white/70">That&apos;s a wrap. Thanks to everyone who built with us.</p>;
  }

  if (now !== null && now >= start) {
    return (
      <p className="inline-flex items-center gap-2.5 rounded-full bg-[#ea4335]/15 px-4 py-2 text-sm font-semibold text-[#f28b82] ring-1 ring-[#ea4335]/40">
        <span aria-hidden className="relative flex size-2.5">
          <span className="absolute inline-flex size-full rounded-full bg-[#ea4335] opacity-70 motion-safe:animate-ping" />
          <span className="relative inline-flex size-2.5 rounded-full bg-[#ea4335]" />
        </span>
        Happening now
      </p>
    );
  }

  const diff = now === null ? null : Math.max(0, start - now);
  const parts =
    diff === null
      ? null
      : [
          { label: "Days", value: Math.floor(diff / 86_400_000) },
          { label: "Hours", value: Math.floor(diff / 3_600_000) % 24 },
          { label: "Mins", value: Math.floor(diff / 60_000) % 60 },
          { label: "Secs", value: Math.floor(diff / 1000) % 60 },
        ];

  return (
    <div role="timer" aria-label={`Time until ${name} starts`} className="flex gap-2 sm:gap-3">
      {(parts ?? ["Days", "Hours", "Mins", "Secs"].map((label) => ({ label, value: null }))).map(
        ({ label, value }) => (
          <div
            key={label}
            className="min-w-[4.25rem] overflow-hidden rounded-xl bg-white/[0.06] px-3 py-2.5 text-center ring-1 ring-white/10 sm:min-w-[4.75rem]"
          >
            <span
              key={value ?? "x"}
              className="countdown-tick block text-2xl font-bold tabular-nums text-white sm:text-3xl"
            >
              {value === null ? "--" : pad(value)}
            </span>
            <span className="mt-1 block font-mono text-[10px] uppercase tracking-[0.16em] text-white/55">
              {label}
            </span>
          </div>
        )
      )}
    </div>
  );
}
