"use client";

import React, { useEffect, useRef } from "react";

const GOOGLE_COLORS = {
  blue: "#4285F4",
  red: "#EA4335",
  yellow: "#FBBC05",
  green: "#34A853",
};

export default function CustomCursor() {
  const iconRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Disable on touch devices
    if (window.matchMedia("(hover: none)").matches) return;

    const icon = iconRef.current;
    const ring = ringRef.current;
    const glow = glowRef.current;

    if (!icon || !ring || !glow) return;

    // Real mouse position
    const mouse = { x: -200, y: -200 };
    // Trailing smooth position
    const trailing = { x: -200, y: -200 };

    let isHovering = false;
    let animId: number;

    const onMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;

      const target = document.elementFromPoint(e.clientX, e.clientY);
      const hoveringInteractive = !!target?.closest(
        "button, a, input, select, textarea, [role='button'], .cursor-pointer, .flip-card, label"
      );

      if (hoveringInteractive !== isHovering) {
        isHovering = hoveringInteractive;
        icon.style.filter = isHovering
          ? `drop-shadow(0 0 8px ${GOOGLE_COLORS.blue}bb)`
          : `drop-shadow(0 0 4px ${GOOGLE_COLORS.blue}55)`;
        icon.style.transform = isHovering ? "scale(1.25)" : "scale(1)";
        ring.style.borderColor = isHovering
          ? `${GOOGLE_COLORS.blue}88`
          : `${GOOGLE_COLORS.green}55`;
      }
    };

    const onMouseDown = () => {
      icon.style.transform = "scale(0.72)";
    };

    const onMouseUp = () => {
      icon.style.transform = isHovering ? "scale(1.25)" : "scale(1)";
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onMouseUp);

    const render = () => {
      // Smooth interpolation physics (lerp)
      trailing.x += (mouse.x - trailing.x) * 0.11;
      trailing.y += (mouse.y - trailing.y) * 0.11;

      // Primary Icon: 28x28
      icon.style.left = `${mouse.x - 14}px`;
      icon.style.top = `${mouse.y - 14}px`;

      // Trailing Ring: 48x48
      ring.style.left = `${trailing.x - 24}px`;
      ring.style.top = `${trailing.y - 24}px`;

      // Ambient Aura Glow: 120x120
      glow.style.left = `${trailing.x - 60}px`;
      glow.style.top = `${trailing.y - 60}px`;

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <>
      <style jsx global>{`
        @media (hover: hover) and (pointer: fine) {
          body,
          a,
          button,
          [role="button"],
          .cursor-pointer,
          input,
          select,
          textarea {
            cursor: none !important;
          }
        }
      `}</style>

      {/* Layer 1: Leading Google Icon Cursor */}
      <div
        ref={iconRef}
        style={{
          position: "fixed",
          zIndex: 9999,
          pointerEvents: "none",
          left: -200,
          top: -200,
          width: 28,
          height: 28,
          transition: "transform 0.12s cubic-bezier(0.22, 1, 0.36, 1), filter 0.2s",
          filter: `drop-shadow(0 0 4px ${GOOGLE_COLORS.blue}55)`,
          willChange: "left, top, transform",
        }}
      >
        <svg width="28" height="28" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M44 24c0-1.1-.1-2.2-.2-3.3H24v6.3h11.3c-.5 2.6-2 4.8-4.2 6.3v5.2h6.8C41.5 35 44 29.9 44 24z"
            fill={GOOGLE_COLORS.blue}
          />
          <path
            d="M24 44c5.4 0 9.9-1.8 13.2-4.8l-6.8-5.2c-1.8 1.2-4.1 1.9-6.4 1.9-4.9 0-9.1-3.3-10.6-7.8H6.4v5.4C9.7 40.1 16.4 44 24 44z"
            fill={GOOGLE_COLORS.green}
          />
          <path
            d="M13.4 28.1c-.4-1.2-.6-2.4-.6-3.7s.2-2.5.6-3.7v-5.4H6.4C5.1 17.6 4 20.7 4 24s1.1 6.4 2.4 8.7l7-5.4z"
            fill={GOOGLE_COLORS.yellow}
          />
          <path
            d="M24 10.6c2.8 0 5.2 1 7.2 2.8l5.4-5.4C33.9 4.9 29.3 3 24 3 16.4 3 9.7 6.9 6.4 13.3l7 5.4C14.9 13.9 19.1 10.6 24 10.6z"
            fill={GOOGLE_COLORS.red}
          />
          <path d="M24 22h12v4H24z" fill="white" />
          <circle cx="24" cy="24" r="7" fill="white" />
        </svg>
      </div>

      {/* Layer 2: Trailing Green/Blue Ring */}
      <div
        ref={ringRef}
        style={{
          position: "fixed",
          zIndex: 9997,
          pointerEvents: "none",
          left: -200,
          top: -200,
          width: 48,
          height: 48,
          borderRadius: "50%",
          border: `1.5px solid ${GOOGLE_COLORS.green}55`,
          transition: "border-color 0.25s",
          willChange: "left, top",
        }}
      />

      {/* Layer 3: Trailing Ambient Blue Aura Glow */}
      <div
        ref={glowRef}
        style={{
          position: "fixed",
          zIndex: 9996,
          pointerEvents: "none",
          left: -200,
          top: -200,
          width: 120,
          height: 120,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${GOOGLE_COLORS.blue}15 0%, transparent 70%)`,
          willChange: "left, top",
        }}
      />
    </>
  );
}
