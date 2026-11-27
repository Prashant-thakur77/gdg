import Image from "next/image";
import { ArrowUpRight, CalendarDays, Lock, MapPin, Pin } from "lucide-react";
import { cn } from "@/lib/utils";
import { UPCOMING_EVENT } from "@/app/data/upcoming";
import { Countdown } from "../fx/countdown";
import { TiltCard } from "../fx/tilt-card";
import { buildMaze } from "../maze";
import { CONTAINER, SECTION, SectionHeading, TEXT_LINK } from "../primitives";

const maze = buildMaze(30, 15, 11);

// Chip colours + where each one floats around the browser mockup on large screens
const CHIPS = [
  { bg: "#fbbc04", fg: "#202124", pos: "lg:absolute lg:-left-4 xl:-left-6 lg:top-14", delay: "0s" },
  { bg: "#ea4335", fg: "#fff", pos: "lg:absolute lg:-right-4 xl:-right-6 lg:top-[38%]", delay: "-1.2s" },
  { bg: "#34a853", fg: "#fff", pos: "lg:absolute lg:-left-4 xl:-left-6 lg:bottom-10", delay: "-2.1s" },
  { bg: "#4285f4", fg: "#fff", pos: "lg:absolute lg:right-8 xl:right-12 lg:-bottom-5", delay: "-0.6s" },
];

/** The pinned "next event" card. Renders nothing when no event is pinned. */
export function HomeUpcoming() {
  const ev = UPCOMING_EVENT;
  if (!ev) return null;

  return (
    <section id="upcoming" className={cn(SECTION, "overflow-x-clip")}>
      <div className={CONTAINER}>
        <SectionHeading
          index="02"
          label="Upcoming"
          color="green"
          title="Our next hackathon is almost here"
          description="A 24 hour overnight hackathon at NIT Hamirpur with ₹1.5 lakh in prizes. Find your way through the maze, build something real."
          action={
            <a href={ev.url} target="_blank" rel="noopener noreferrer" className={TEXT_LINK}>
              {ev.host}
              <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          }
        />

        {/* Animated Google-colour border */}
        <div data-reveal className="g-border mt-12 rounded-[2rem] p-[2px] shadow-[0_40px_120px_-40px_rgba(66,133,244,0.55)]">
          <div className="relative overflow-hidden rounded-[calc(2rem-2px)] bg-[#0b1020] text-white">
            {/* Maze backdrop: walls faintly, solution path draws itself on a loop */}
            <svg
              aria-hidden
              viewBox={`0 0 ${maze.width} ${maze.height}`}
              preserveAspectRatio="xMidYMid slice"
              className="maze-bg pointer-events-none absolute inset-0 size-full"
              fill="none"
            >
              <defs>
                <linearGradient id="maze-route" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#4285f4" />
                  <stop offset="0.35" stopColor="#ea4335" />
                  <stop offset="0.7" stopColor="#fbbc04" />
                  <stop offset="1" stopColor="#34a853" />
                </linearGradient>
              </defs>
              <path d={maze.walls} stroke="rgb(255 255 255 / 0.07)" strokeWidth="1.5" strokeLinecap="square" />
              <path
                d={maze.solution}
                pathLength={1}
                className="maze-route"
                stroke="url(#maze-route)"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <div aria-hidden className="pointer-events-none absolute -left-32 -top-32 size-96 rounded-full bg-[#4285f4]/25 blur-3xl" />
            <div aria-hidden className="pointer-events-none absolute -bottom-40 right-0 size-[28rem] rounded-full bg-[#34a853]/20 blur-3xl" />

              <div className="relative grid items-center gap-10 p-6 sm:p-10 lg:grid-cols-12 lg:gap-8 xl:gap-12 lg:p-14">
                {/* Copy */}
                  <div className="relative z-10 lg:col-span-6">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#0b1020]">
                        <Pin aria-hidden className="pin-wiggle size-3.5 fill-[#ea4335] text-[#ea4335]" />
                        Pinned
                      </span>
                      <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white/85 ring-1 ring-white/15">
                        <span aria-hidden className="relative flex size-2">
                          <span className="absolute inline-flex size-full rounded-full bg-[#34a853] opacity-70 motion-safe:animate-ping" />
                          <span className="relative inline-flex size-2 rounded-full bg-[#34a853]" />
                        </span>
                        Upcoming {ev.kind}
                      </span>
                    </div>

                      <h3 className="peakhacks-title mt-6 text-4xl font-bold leading-[0.95] tracking-tight sm:text-5xl md:text-6xl lg:text-5xl xl:text-6xl 2xl:text-7xl">
                        {ev.name}
                      </h3>
                      <p className="mt-5 max-w-md text-lg leading-relaxed text-white/75">{ev.tagline}</p>

                      <ul className="mt-6 space-y-2 font-mono text-xs uppercase tracking-[0.12em] text-white/65">
                        <li className="flex items-center gap-2">
                          <CalendarDays aria-hidden className="size-4 text-[#8ab4f8]" />
                          {ev.dateLabel}
                        </li>
                        <li className="flex items-center gap-2">
                          <MapPin aria-hidden className="size-4 text-[#f28b82]" />
                          {ev.venue}
                        </li>
                      </ul>

                      <div className="mt-8">
                        <Countdown name={ev.name} startsAt={ev.startsAt} endsAt={ev.endsAt} />
                      </div>

                      <a
                        href={ev.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-shine group mt-9 inline-flex h-14 items-center justify-center gap-2.5 rounded-full bg-[#8ab4f8] px-8 text-base font-semibold text-[#0b1020] transition-[background-color,scale] duration-300 hover:scale-[1.03] hover:bg-[#aecbfa] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b1020]"
                      >
                        Visit now
                        <ArrowUpRight
                          aria-hidden
                          className="size-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        />
                      </a>
                  </div>

                  {/* Browser mockup of the event site */}
                      <div className="lg:col-span-6">
                        <div className="relative lg:ml-4 lg:mr-2 xl:mx-4">
                          <a
                            href={ev.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            tabIndex={-1}
                            aria-hidden
                            data-cursor={`Visit ${ev.name}`}
                            className="group block"
                          >
                            <TiltCard className="overflow-hidden rounded-2xl bg-[#151b2e] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)] ring-1 ring-white/15">
                              <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
                                <span className="flex gap-1.5">
                                  <span className="size-2.5 rounded-full bg-[#ea4335]" />
                                  <span className="size-2.5 rounded-full bg-[#fbbc04]" />
                                  <span className="size-2.5 rounded-full bg-[#34a853]" />
                                </span>
                                <span className="flex min-w-0 flex-1 items-center gap-1.5 rounded-md bg-white/[0.07] px-3 py-1 font-mono text-[11px] text-white/60">
                                  <Lock className="size-3 shrink-0" />
                                  <span className="truncate">{ev.host}</span>
                                </span>
                              </div>
                              <div className="relative aspect-[1200/630] overflow-hidden">
                                <Image
                                  src={ev.image}
                                  alt=""
                                  fill
                                  sizes="(min-width: 1024px) 640px, 100vw"
                                  className="object-cover transition-transform duration-700 [transition-timing-function:var(--ease-out-expo)] group-hover:scale-105"
                                />
                                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#0b1020]/50 to-transparent" />
                              </div>
                            </TiltCard>
                          </a>

                          {/* Stat chips: a row on small screens, floating around the mockup on large */}
                          <ul className="mt-5 flex flex-wrap gap-2 lg:contents">
                            {ev.stats.map((stat, i) => {
                              const chip = CHIPS[i % CHIPS.length];
                              return (
                                <li
                                  key={stat.label}
                                  className={cn("float-chip z-10", chip.pos)}
                                  style={{ animationDelay: chip.delay }}
                                >
                                  <span
                                    className="flex items-baseline gap-1.5 rounded-full px-3.5 py-2 text-sm font-bold shadow-lg shadow-black/30"
                                    style={{ background: chip.bg, color: chip.fg }}
                                  >
                                    {stat.value}
                                    <span className="text-[10px] font-semibold uppercase tracking-[0.1em] opacity-80">
                                      {stat.label}
                                    </span>
                                  </span>
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </section>
            );
}
