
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
// Excludes organisers and ordinary core members.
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
          <Eyebrow color="blue" className="text-[11px]">
            Main Organisers
          </Eyebrow>

          <ul className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-3">
            {organisers.map((m, index) => (
              <li
                key={m.name}
                data-reveal
                style={{ "--i": index } as React.CSSProperties}
                className="group overflow-hidden rounded-2xl border border-border bg-card"
              >
                <div
                 className="relative aspect-[4/3] overflow-hidden bg-muted"
                >
                  <Image
                    src={m.image || DEFAULT_IMAGE}
                    alt={m.name}
                    fill
                    sizes="(min-width: 640px) 33vw, 100vw"
                    className="object-cover transition-transform duration-700 [transition-timing-function:var(--ease-out-expo)] group-hover:scale-110"
                  />
                </div>

                <div className="p-5">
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

        {/* core team */}
        <div className="mt-14" data-reveal>
          <Eyebrow color="green" className="text-[11px]">
            Core Team
          </Eyebrow>

          <ul className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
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
                  sizes="(min-width: 1024px) 16vw, (min-width: 640px) 30vw, 50vw"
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
