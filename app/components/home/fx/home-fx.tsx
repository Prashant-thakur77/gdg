"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = () => window.matchMedia("(hover: hover) and (pointer: fine)").matches;

/**
 * Home page motion layer, mounted once:
 *  - Lenis smooth scrolling (neutomni-style), incl. same-page #anchor links
 *  - reveal-on-scroll for every [data-reveal] element
 *  - scroll parallax for [data-parallax] elements
 *  - hero dot-grid spotlight that follows the cursor
 *  - a pill that follows the cursor and opens over any [data-cursor="Label"] element
 * Movement is skipped for prefers-reduced-motion (reveals become a plain fade);
 * cursor effects only run with a mouse.
 */
export function HomeFx() {
  const pillRef = useRef<HTMLDivElement>(null);

  // Smooth scroll
  useEffect(() => {
    if (reducedMotion()) return;
    const lenis = new Lenis({ lerp: 0.085, autoRaf: true });

    // Capture phase so we run before next/link; Link skips events we already handled.
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!link || link.target === "_blank") return;
      const url = new URL(link.href);
      if (url.origin !== location.origin || url.pathname !== location.pathname || !url.hash) return;
      const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target); // honours scroll-margin-top
      history.replaceState(null, "", url.hash);
    };
    document.addEventListener("click", onClick, true);

    return () => {
      document.removeEventListener("click", onClick, true);
      lenis.destroy();
    };
  }, []);

  // Reveal on scroll (CSS turns it into a plain fade for reduced motion)
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("fx");
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -10% 0px" }
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));
    return () => {
      io.disconnect();
      root.classList.remove("fx");
    };
  }, []);

  // Parallax: [data-parallax="0.08"] drifts against the scroll by that factor
  useEffect(() => {
    if (reducedMotion()) return;
    const els = [...document.querySelectorAll<HTMLElement>("[data-parallax]")];
    if (!els.length) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      for (const el of els) {
        // Measure the untransformed parent so our own offset doesn't feed back in
        const r = (el.parentElement ?? el).getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) continue;
        const fromCenter = r.top + r.height / 2 - vh / 2;
        const speed = parseFloat(el.dataset.parallax ?? "0");
        el.style.transform = `translate3d(0, ${(-fromCenter * speed).toFixed(1)}px, 0)`;
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Hero spotlight: feed the cursor position to CSS
  useEffect(() => {
    const area = document.querySelector<HTMLElement>("[data-spotlight]");
    if (!area || !finePointer()) return;
    let raf = 0;
    let px = 0;
    let py = 0;
    const apply = () => {
      raf = 0;
      area.style.setProperty("--mx", `${px}px`);
      area.style.setProperty("--my", `${py}px`);
    };
    const onMove = (e: PointerEvent) => {
      const rect = area.getBoundingClientRect();
      px = e.clientX - rect.left;
      py = e.clientY - rect.top;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    area.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      area.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Cursor pill
  useEffect(() => {
    const pill = pillRef.current;
    if (!pill || reducedMotion() || !finePointer()) return;
    const tracks = pill.querySelectorAll<HTMLSpanElement>("[data-pill-text]");

    let x = 0;
    let y = 0;
    let tx = 0;
    let ty = 0;
    let raf = 0;
    let seen = false;
    let current: Element | null = null;

    const hitTest = () => {
      const el = document.elementFromPoint(tx, ty)?.closest("[data-cursor]") ?? null;
      if (el === current) return;
      current = el;
      if (el) {
        const label = el.getAttribute("data-cursor") ?? "";
        // Two identical halves so translateX(-50%) loops seamlessly
        tracks.forEach((t) => (t.textContent = `${label} · ${label} · `));
        pill.dataset.state = "active";
      } else {
        pill.dataset.state = "idle";
      }
    };

    const tick = () => {
      x += (tx - x) * 0.2;
      y += (ty - y) * 0.2;
      pill.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.2 ? requestAnimationFrame(tick) : 0;
    };

    const onMove = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!seen) {
        seen = true;
        x = tx;
        y = ty;
      }
      if (!raf) raf = requestAnimationFrame(tick);
      hitTest();
    };
    // Content moves under a still cursor while scrolling
    const onScroll = () => seen && hitTest();
    const onLeave = () => {
      current = null;
      pill.dataset.state = "idle";
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={pillRef} className="cursor-pill" data-state="idle" aria-hidden>
      <div className="cursor-pill__card">
        <div className="cursor-pill__track">
          <span data-pill-text />
          <span data-pill-text />
        </div>
      </div>
    </div>
  );
}
