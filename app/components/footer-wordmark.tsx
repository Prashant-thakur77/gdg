"use client";

import { useEffect, useRef } from "react";

const LETTERS = [
  { ch: "G", className: "text-google-blue", tilt: -10 },
  { ch: "D", className: "text-google-red", tilt: 8 },
  { ch: "G", className: "text-google-green", tilt: -6 },
];

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const easeOutCubic = (t: number) => 1 - (1 - t) ** 3;

/**
 * Big "GDG" at the foot of the page. Letters sit below a mask and rise into place,
 * one after another, tied to how far the wordmark has scrolled into view.
 */
export function FooterWordmark() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = ref.current;
    if (!box || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const letters = [...box.querySelectorAll<HTMLElement>("[data-letter]")];
    let raf = 0;
    let listening = false;

    const update = () => {
      raf = 0;
      const r = box.getBoundingClientRect();
      // 0 when the top edge enters the viewport, 1 once the whole word is on screen
      const p = clamp((window.innerHeight - r.top) / (r.height * 1.1));
      letters.forEach((el, i) => {
        const t = easeOutCubic(clamp(p * 1.7 - i * 0.3));
        const tilt = LETTERS[i].tilt * (1 - t);
        el.style.transform = `translate3d(0, ${((1 - t) * 105).toFixed(2)}%, 0) rotate(${tilt.toFixed(2)}deg)`;
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    // Only track scroll while the wordmark is near the viewport
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !listening) {
          listening = true;
          window.addEventListener("scroll", onScroll, { passive: true });
          window.addEventListener("resize", onScroll, { passive: true });
        } else if (!entry.isIntersecting && listening) {
          listening = false;
          window.removeEventListener("scroll", onScroll);
          window.removeEventListener("resize", onScroll);
        }
        update();
      },
      { rootMargin: "200px 0px" }
    );
    update();
    io.observe(box);

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="mt-16 select-none overflow-hidden text-center text-[clamp(5rem,24vw,15rem)] font-bold leading-none tracking-tighter"
    >
      {LETTERS.map((l, i) => (
        <span key={i} data-letter className={`wordmark-letter ${l.className}`}>
          {l.ch}
        </span>
      ))}
    </div>
  );
}
