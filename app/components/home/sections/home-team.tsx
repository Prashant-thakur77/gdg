
import type React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import teamData from "@/public/assets/team-data.json";
import { TEAM_SIZE } from "@/app/data/chapter";
import {
  CONTAINER,
  Eyebrow,
  SECTION,
  SectionHeading,
  TEXT_LINK,
} from "../primitives";

const members = teamData.teamMembers;

// Three main GDGoC organisers
const organisers = members
  .filter((m) => m.position?.trim().toLowerCase() === "gdgoc organizer")
  .slice(0, 3);

// Twelve position holders.

const positionHolders = members
  .filter((m) => {
    const position = m.position?.trim().toLowerCase();

    return (
      position &&
      position !== "gdgoc organizer" &&
      position !== "core member" &&
      position !== "executive" &&
      position !== "volunteer"
    );
  })
  .slice(0, 12);

// Default image for members without photographs
const DEFAULT_IMAGE = "/assets/default-profile.png";

export function HomeTeam() {
  return (
    <section id="team" className={SECTION}>
      <div className={CONTAINER}>
        <SectionHeading
          index="04"
          label="Team"
          color="yellow"
          title="The people behind GDG NITH"
          description={`${TEAM_SIZE} students who plan the events, mentor juniors and build in the open.`}
        />

        {/* Main Organisers */}
        <div className="mt-12">
          <div className="flex justify-center">
            <Eyebrow color="blue" className="text-[11px]">
              Main Organisers
            </Eyebrow>
          </div>

          <ul className="mx-auto mt-5 grid max-w-[220px] grid-cols-1 gap-8 sm:max-w-3xl sm:grid-cols-3 sm:gap-14">
            {organisers.map((m, index) => (
              <li
                key={m.name}
                data-reveal
                style={{ "--i": index } as React.CSSProperties}
                className="group overflow-hidden rounded-2xl border border-border bg-card"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                  <Image
                    src={m.image || DEFAULT_IMAGE}
                    alt={m.name}
                    fill
                    sizes="(min-width: 640px) 220px, 220px"
                    className="object-cover transition-transform duration-700 [transition-timing-function:var(--ease-out-expo)] group-hover:scale-110"
                  />
                </div>

                <div className="p-4">
                  <p className="font-semibold text-foreground">
                    {m.name}
                  </p>
                  <Eyebrow color="blue" className="mt-1.5 text-[11px]">
                    {m.position}
                  </Eyebrow>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Core Team */}
        <div className="mx-auto mt-14 max-w-3xl" data-reveal>
          <div className="flex justify-center"> 
          <Eyebrow color="green" className="text-[11px]">
            Core Team
          </Eyebrow>
          </div>

          <ul className="mx-auto mt-5 grid max-w-[300px] grid-cols-3 gap-5 sm:mx-0 sm:max-w-none sm:grid-cols-3 sm:gap-7 lg:grid-cols-6">
            {positionHolders.map((m, index) => (
              <li
                key={m.name}
                data-cursor={m.name}
                data-reveal
                style={{ "--i": index } as React.CSSProperties}
                className="group relative aspect-square overflow-hidden rounded-xl bg-muted transition-[border-radius] duration-500 [transition-timing-function:var(--ease-out-expo)] hover:rounded-[50%]"
              >
                <Image
                  src={m.image || DEFAULT_IMAGE}
                  alt={m.name}
                  fill
                  sizes="(min-width: 1024px) 140px, (min-width: 640px) 30vw, 90px"
                  className="object-cover transition-transform duration-700 [transition-timing-function:var(--ease-out-expo)] group-hover:scale-110"
                />
              </li>
            ))}
          </ul>

          <div className="mt-8 flex justify-end">
            <Link href="/team" className={TEXT_LINK}>
              Meet the full team
              <ArrowRight
                aria-hidden
                className="size-4 transition-transform group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
