import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { events } from "@/app/data/events-data";
import { BUTTON_OUTLINE, CONTAINER, GOOGLE_COLORS, SECTION, SectionHeading, TEXT_LINK } from "../primitives";

// events-data.ts is ordered newest first
const featured = events.slice(0, 5);

// Fixed "random" looks so server and client render the same thing
const TILT = [-5, 4, -3, 6, -4];
const PARALLAX = [0.08, -0.06, 0.1, -0.05, 0.07];
const TAPE = [GOOGLE_COLORS.yellow, GOOGLE_COLORS.blue, GOOGLE_COLORS.green, GOOGLE_COLORS.red, GOOGLE_COLORS.yellow];
const STICKER = [
  { bg: "#1a73e8", fg: "#fff" },
  { bg: "#d93025", fg: "#fff" },
  { bg: "#fbbc04", fg: "#202124" },
  { bg: "#188038", fg: "#fff" },
  { bg: "#1a73e8", fg: "#fff" },
];
const NUMBER_INK = ["#1a73e8", "#d93025", "#e37400", "#188038", "#1a73e8"];

export function HomeEvents() {
  return (
    <section id="events" className={cn(SECTION, "overflow-x-clip")}>
      <div className={CONTAINER}>
        <SectionHeading
          index="03"
          label="Events"
          color="red"
          title="Recent events"
          description="Workshops, hackathons and flagship fests from the 2025–26 session."
          action={
            <Link href="/events" className={TEXT_LINK}>
              All events
              <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          }
        />

        <ol className="mt-16 space-y-24 lg:mt-24 lg:space-y-0">
          {featured.map((event, i) => {
            // Even rows: text left, photo right. Odd rows: mirrored.
            const flip = i % 2 === 1;
            const short = event.title.split(" — ")[0];
            const sticker = STICKER[i % STICKER.length];
            return (
              <li
                key={event.id}
                className={cn("grid items-center gap-10 lg:grid-cols-12 lg:gap-8", i > 0 && "lg:-mt-16")}
              >
                {/* Description */}
                <div
                  data-reveal
                  className={cn(
                    "lg:row-start-1 lg:col-span-5",
                    flip ? "lg:col-start-8" : "lg:col-start-1"
                  )}
                >
                  <span
                    aria-hidden
                    className="block text-6xl font-bold leading-none tracking-tight md:text-7xl"
                    style={{ color: NUMBER_INK[i % NUMBER_INK.length] }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="mt-6 font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
                    {event.date}
                  </p>
                  <h3 className="mt-3 text-3xl font-bold tracking-tight text-balance md:text-4xl">
                    {event.title}
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
                    {event.description}
                  </p>
                  <Link href={`/events/${event.id}`} className={cn(TEXT_LINK, "mt-6")}>
                    View event
                    <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>

                {/* Polaroid */}
                <div
                  className={cn(
                    "order-first lg:order-none lg:row-start-1 lg:col-span-6",
                    flip ? "lg:col-start-1" : "lg:col-start-7"
                  )}
                >
                  <div
                    data-reveal="drop"
                    style={{ "--drop-rot": `${flip ? -12 : 12}deg` } as React.CSSProperties}
                    className={cn(
                      "mx-auto w-full max-w-[20rem] sm:max-w-[24rem]",
                      flip ? "lg:ml-10 lg:mr-auto" : "lg:ml-auto lg:mr-10"
                    )}
                  >
                    <div data-parallax={PARALLAX[i % PARALLAX.length]}>
                      <Link
                        href={`/events/${event.id}`}
                        tabIndex={-1}
                        aria-hidden
                        data-cursor="View event"
                        className="polaroid group"
                        style={{ "--r": `${TILT[i % TILT.length]}deg` } as React.CSSProperties}
                      >
                        <span
                          className="polaroid-tape"
                          style={{ background: TAPE[i % TAPE.length] }}
                        />
                        <span className="relative block aspect-[4/5] overflow-hidden rounded-[2px] bg-neutral-200">
                          <Image
                            src={event.image}
                            alt=""
                            fill
                            sizes="(min-width: 640px) 384px, 320px"
                            className="object-cover transition-transform duration-700 [transition-timing-function:var(--ease-out-expo)] group-hover:scale-[1.06]"
                          />
                        </span>
                        <span className="block px-1 pb-4 pt-3.5">
                          <span className="block truncate text-lg font-bold tracking-tight">{short}</span>
                          <span className="mt-0.5 block font-mono text-[11px] text-neutral-500">
                            {event.date}
                          </span>
                        </span>
                        {event.participants ? (
                          <span
                            className="polaroid-sticker"
                            style={{ background: sticker.bg, color: sticker.fg }}
                          >
                            {event.participants}
                            <small>attendees</small>
                          </span>
                        ) : null}
                      </Link>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>

        {/* View all events */}
        <div data-reveal className="mt-16 flex justify-center lg:mt-24">
          <Link
            href="/events"
            className={cn(BUTTON_OUTLINE, "gap-2")}
          >
            View all events
            <ArrowRight aria-hidden className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
