"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

const MAX_DRIFT = 60; // px per spawn, keeps fast flicks from flinging images off-screen

/**
 * Moving the mouse across this area leaves a trail of pictures that pop in,
 * drift with the cursor and shrink away. Mouse + motion-allowed only; images are
 * fetched the first time the area comes near the viewport.
 */
export function ImageTrail({
  images,
  className,
  children,
}: {
  images: string[];
  className?: string;
  children: React.ReactNode;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const layer = layerRef.current;
    if (!root || !layer || !images.length) return;
    if (
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;

    let ready = false;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        images.forEach((src) => {
          const img = new Image();
          img.src = src;
        });
        ready = true;
        io.disconnect();
      },
      { rootMargin: "400px 0px" }
    );
    io.observe(root);

    let spacing = window.innerWidth / 9;
    let lastX = 0;
    let lastY = 0;
    let travelled = 0;
    let tracking = false;
    let next = 0;

    const spawn = (x: number, y: number, dx: number, dy: number) => {
      const img = document.createElement("img");
      img.src = images[next];
      next = (next + 1) % images.length;
      img.alt = "";
      img.className = "trail-img";
      img.decoding = "async";
      layer.appendChild(img);

      const ox = -50 + (Math.random() - 0.5) * 60;
      const oy = -50 + (Math.random() - 0.5) * 10;
      const r1 = (Math.random() - 0.5) * 20;
      const r2 = (Math.random() - 0.5) * 20;
      const at = (px: number, py: number, rot: number, s: number) =>
        `translate(${px}px, ${py}px) translate(${ox}%, ${oy}%) rotate(${rot}deg) scale(${s})`;
      const ex = x + dx * 4;
      const ey = y + dy * 4;

      const anim = img.animate(
        [
          { transform: at(x, y, r1, 1.3), easing: "cubic-bezier(0.34, 1.56, 0.64, 1)" },
          { transform: at(x + dx * 1.5, y + dy * 1.5, (r1 + r2) / 2, 1), offset: 0.3, easing: "cubic-bezier(0.16, 1, 0.3, 1)" },
          { transform: at(ex, ey, r2, 1), opacity: 1, offset: 0.78, easing: "cubic-bezier(0.36, 0, 0.66, -0.56)" },
          { transform: at(ex, ey, r2, 0.5), opacity: 0 },
        ],
        { duration: 1600, fill: "forwards" }
      );
      anim.onfinish = () => img.remove();
    };

    const onMove = (e: MouseEvent) => {
      const rect = root.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (!tracking) {
        tracking = true;
        lastX = x;
        lastY = y;
        return;
      }
      const dx = x - lastX;
      const dy = y - lastY;
      travelled += Math.abs(dx) + Math.abs(dy);
      if (ready && travelled > spacing) {
        travelled = 0;
        const clampD = (v: number) => Math.max(-MAX_DRIFT, Math.min(MAX_DRIFT, v));
        spawn(x, y, clampD(dx), clampD(dy));
      }
      lastX = x;
      lastY = y;
    };
    const onLeave = () => {
      tracking = false;
      travelled = 0;
    };
    const onResize = () => {
      spacing = window.innerWidth / 9;
    };

    root.addEventListener("mousemove", onMove, { passive: true });
    root.addEventListener("mouseleave", onLeave);
    window.addEventListener("resize", onResize, { passive: true });
    return () => {
      io.disconnect();
      root.removeEventListener("mousemove", onMove);
      root.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("resize", onResize);
      layer.replaceChildren();
    };
  }, [images]);

  return (
    <div ref={rootRef} className={cn("relative overflow-hidden", className)}>
      <div ref={layerRef} aria-hidden className="pointer-events-none absolute inset-0" />
      {children}
    </div>
  );
}
