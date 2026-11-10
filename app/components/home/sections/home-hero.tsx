import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { events } from "@/app/data/events-data";
import { UPCOMING_EVENT } from "@/app/data/upcoming";
import { TEAM_SIZE } from "@/app/data/chapter";
import { CountUp } from "../fx/count-up";
import { BUTTON_OUTLINE, BUTTON_PRIMARY, CONTAINER, GOOGLE_COLORS, type GoogleColor } from "../primitives";

// "500+" -> 500, "400–500" -> 400
const totalParticipants = events.reduce(
  (sum, e) => sum + (parseInt(e.participants ?? "", 10) || 0),
  0
);
const workshopCount = events.filter((e) => /workshop/i.test(e.title)).length;

// `ink` = darker Google shade with enough contrast for text on a light tint
const stats: { label: string; value: number; suffix?: string; color: GoogleColor; ink: string }[] = [
  { label: "Events hosted", value: events.length, color: "blue", ink: "#1a73e8" },
  {
    label: "Participants",
    value: Math.floor(totalParticipants / 100) * 100,
    suffix: "+",
    color: "red",
    ink: "#d93025",
  },
  { label: "Hands-on workshops", value: workshopCount, color: "yellow", ink: "#e37400" },
  { label: "Team members", value: TEAM_SIZE, color: "green", ink: "#188038" },
];

const latest = events[0];

const PALETTE = [GOOGLE_COLORS.blue, GOOGLE_COLORS.red, GOOGLE_COLORS.yellow, GOOGLE_COLORS.green];

const tagline: { word: string; className: string; offset: number }[] = [
  { word: "Learn.", className: "text-google-blue", offset: 1 },
  { word: "Build.", className: "text-google-red", offset: 2 },
  { word: "Connect.", className: "text-google-green", offset: 0 },
];

/** Each letter hops in a wave and flips to another Google colour while its word is hovered. */
function HoverWord({ word, className, offset }: (typeof tagline)[number]) {
  return (
    <span className={cn("hero-word mr-[0.25em] inline-block last:mr-0", className)}>
      {[...word].map((ch, i) => (
        <span
          key={i}
          className="hero-char"
          style={
            {
              "--ci": i,
              "--cc": PALETTE[(i + offset) % PALETTE.length],
              "--rot": `${i % 2 ? 7 : -7}deg`,
            } as React.CSSProperties
          }
        >
          {ch}
        </span>
      ))}
    </span>
  );
}

export function HomeHero() {
  return (
    <section id="home" data-spotlight className="relative scroll-mt-20 overflow-hidden">
      <div aria-hidden className="bg-dot-grid pointer-events-none absolute inset-0" />
      <div aria-hidden className="hero-spotlight pointer-events-none absolute inset-0" />

      <div
        className={cn(
          CONTAINER,
          "relative grid items-center gap-12 pb-14 pt-28 md:pb-20 md:pt-36 lg:grid-cols-12 lg:gap-8"
        )}
      >
        <div className="lg:col-span-7">
          {UPCOMING_EVENT ? (
            // Pinned event: animated Google-colour ring around the pill
            <a
              href={UPCOMING_EVENT.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group fade-up g-border inline-flex max-w-full rounded-full p-[1.5px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-link focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <span className="inline-flex min-w-0 items-center gap-2.5 rounded-full bg-background py-1.5 pl-3 pr-4 text-sm text-foreground transition-colors group-hover:bg-muted">
                <span aria-hidden className="relative flex size-2 shrink-0">
                  <span className="absolute inline-flex size-full rounded-full bg-google-green opacity-60 motion-safe:animate-ping" />
                  <span className="relative inline-flex size-2 rounded-full bg-google-green" />
                </span>
                <span className="truncate">
                  <span className="text-muted-foreground">Upcoming {UPCOMING_EVENT.kind}:</span>{" "}
                  <span className="font-semibold">{UPCOMING_EVENT.name}</span>
                </span>
                <ArrowUpRight
                  aria-hidden
                  className="size-3.5 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </span>
            </a>
          ) : (
            <Link
              href={`/events/${latest.id}`}
              className="group fade-up inline-flex max-w-full items-center gap-2.5 rounded-full border border-border bg-background py-1.5 pl-3 pr-4 text-sm text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-link"
            >
              <span aria-hidden className="relative flex size-2 shrink-0">
                <span className="absolute inline-flex size-full rounded-full bg-google-blue opacity-60 motion-safe:animate-ping" />
                <span className="relative inline-flex size-2 rounded-full bg-google-blue" />
              </span>
              <span className="truncate">
                <span className="text-muted-foreground">Latest:</span> {latest.title.split(" — ")[0]}
              </span>
              <ArrowRight
                aria-hidden
                className="size-3.5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5"
              />
            </Link>
          )}

          <h1 className="mt-8">
            <span
              className="fade-up block font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground sm:text-sm"
              style={{ animationDelay: "80ms" }}
            >
              Google Developer Groups · NIT Hamirpur
            </span>
            <span className="sr-only">Learn. Build. Connect.</span>
            <span
              aria-hidden
              className="fade-up mt-4 block text-5xl font-bold leading-[1.02] tracking-tight sm:text-6xl xl:text-7xl"
              style={{ animationDelay: "160ms" }}
            >
              {tagline.map((t) => (
                <HoverWord key={t.word} {...t} />
              ))}
            </span>
          </h1>

          <p
            className="fade-up mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground md:text-xl"
            style={{ animationDelay: "240ms" }}
          >
            Empowering developers, elevating innovation. We run workshops, hackathons and
            open-source drives for every student at NIT Hamirpur who wants to build.
          </p>

          <div
            className="fade-up mt-10 flex flex-col gap-3 sm:flex-row"
            style={{ animationDelay: "320ms" }}
          >
            {/* Plain <a>: same-page anchors are smooth-scrolled by HomeFx */}
            <a href="#events" className={cn(BUTTON_PRIMARY, "group")}>
              Explore events
              <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a href="#team" className={BUTTON_OUTLINE}>
              Meet the team
            </a>
          </div>
        </div>

        <div
          className="fade-up mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none"
          style={{ animationDelay: "200ms" }}
        >
          <div className="hero-float">
            <Image
              src="/assets/hero-img.svg"
              alt=""
              width={474}
              height={372}
              priority
              className="h-auto w-full"
            />
          </div>
        </div>
      </div>

      <div className={cn(CONTAINER, "relative pb-4")}>
        <dl
          className="fade-up grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border lg:grid-cols-4"
          style={{ animationDelay: "420ms" }}
        >
          {stats.map((s, i) => (
            <div
              key={s.label}
              className="stat-cell bg-background p-5 sm:p-6"
              style={{ "--c": GOOGLE_COLORS[s.color], "--ink": s.ink } as React.CSSProperties}
            >
              <dt className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                <span aria-hidden className="stat-dot" />
                {s.label}
              </dt>
              <dd className="stat-value mt-3 text-3xl font-bold tracking-tight tabular-nums sm:text-4xl">
                <CountUp to={s.value} suffix={s.suffix} delay={500 + i * 120} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
