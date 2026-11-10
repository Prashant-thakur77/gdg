"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

/**
 * Downloads nothing until scrolled near, plays only while on screen.
 */
export function AboutVideo({ src }: { src: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!video.src) {
            video.muted = true; // autoplay policy needs the property, not just the attribute
            video.src = src;
          }
          if (!reduceMotion) video.play().catch(() => {});
        } else if (!video.paused) {
          video.pause();
        }
      },
      { rootMargin: "200px 0px", threshold: 0.25 }
    );
    io.observe(video);
    return () => io.disconnect();
  }, [src]);

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-border bg-muted">
      <video
        ref={ref}
        muted
        loop
        playsInline
        preload="none"
        controls={false}
        aria-label="Highlights from GDG NIT Hamirpur events"
        className="size-full object-cover"
      />
      <button
        type="button"
        onClick={() => {
          const video = ref.current;
          if (!video) return;
          video.muted = !video.muted;
          setMuted(video.muted);
        }}
        aria-label={muted ? "Unmute video" : "Mute video"}
        className="absolute bottom-3 right-3 flex size-10 items-center justify-center rounded-full bg-black/60 text-white transition-colors hover:bg-black/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        {muted ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
      </button>
    </div>
  );
}
