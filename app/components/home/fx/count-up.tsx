"use client";

import { useEffect, useRef } from "react";

const format = (n: number, suffix: string) => `${Math.round(n).toLocaleString("en-US")}${suffix}`;
const easeOutExpo = (t: number) => (t >= 1 ? 1 : 1 - 2 ** (-10 * t));

/**
 * Counts from 0 to `to` the first time it scrolls into view.
 * Server HTML already holds the final number, so no-JS readers see it too.
 */
export function CountUp({
  to,
  suffix = "",
  duration = 1800,
  delay = 0,
  className,
}: {
  to: number;
  suffix?: string;
  duration?: number;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.textContent = format(0, suffix);
    let raf = 0;

    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      const start = performance.now() + delay;
      const step = (now: number) => {
        const t = Math.max(0, Math.min(1, (now - start) / duration));
        el.textContent = format(to * easeOutExpo(t), suffix);
        if (t < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    });
    io.observe(el);

    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      el.textContent = format(to, suffix);
    };
  }, [to, suffix, duration, delay]);

  return (
    <span ref={ref} className={className}>
      {format(to, suffix)}
    </span>
  );
}
