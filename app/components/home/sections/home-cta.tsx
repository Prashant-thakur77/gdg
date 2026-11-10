import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { events } from "@/app/data/events-data";
import { ImageTrail } from "../fx/image-trail";
import { BUTTON_OUTLINE, BUTTON_PRIMARY, CONTAINER, GOOGLE_COLORS, SplitWords } from "../primitives";

const INSTAGRAM = "https://www.instagram.com/nith_gdgl?igsh=MXNkODU4bGh1eGo1NQ==";

// Small, optimised copies of the event photos for the mouse trail (384px, q75 = allowed defaults)
const trailImages = [...new Set(events.map((e) => e.image))].map(
  (src) => `/_next/image?url=${encodeURIComponent(src)}&w=384&q=75`
);

const stagger = (i: number) => ({ "--i": i }) as React.CSSProperties;

/** Sits on the page background (no band) so it runs straight into the footer. */
export function HomeCta() {
  return (
    <section id="connect" className="scroll-mt-20">
      <ImageTrail images={trailImages}>
        <div aria-hidden className="cta-dots pointer-events-none absolute inset-0" />
        <div
          className={cn(
            CONTAINER,
            "relative z-10 flex flex-col items-center pb-20 pt-24 text-center md:pb-28 md:pt-32"
          )}
        >
          <p
            data-reveal
            className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground"
          >
            <span aria-hidden className="flex gap-1">
              {Object.values(GOOGLE_COLORS).map((c) => (
                <span key={c} className="size-1.5 rounded-full" style={{ background: c }} />
              ))}
            </span>
            Get involved
          </p>
          <h2
            data-reveal
            style={stagger(1)}
            className="mt-6 max-w-4xl text-5xl font-bold tracking-tight text-balance md:text-7xl"
          >
            <SplitWords text="Let's build something together." />
          </h2>
          <p
            data-reveal
            style={stagger(2)}
            className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground"
          >
            Workshops, hackathons and open-source drives run all year. Follow along so you
            never miss the next one.
          </p>
          <div data-reveal style={stagger(3)} className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a
              href={INSTAGRAM}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(BUTTON_PRIMARY, "group")}
            >
              Follow on Instagram
              <ArrowUpRight
                aria-hidden
                className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
            <a href="mailto:gdscnith@gmail.com" className={BUTTON_OUTLINE}>
              Email us
            </a>
          </div>
        </div>
      </ImageTrail>
    </section>
  );
}
