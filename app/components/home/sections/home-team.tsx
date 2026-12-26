import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import teamData from "@/public/assets/team-data.json";
import { TEAM_SIZE } from "@/app/data/chapter";
import { CONTAINER, Eyebrow, SECTION, SectionHeading, TEXT_LINK } from "../primitives";

const members = teamData.teamMembers;
// 11 faces + one "+N" tile = 12 tiles: 3 rows of 4 on mobile, 2 rows of 6 above that
const preview = members.filter((m) => m.image).slice(0, 11);
const remaining = TEAM_SIZE - preview.length;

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
          action={
            <Link href="/team" className={TEXT_LINK}>
              Meet the full team
              <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          }
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          {/* Campus lead */}
          <figure
            data-reveal
            className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card sm:flex-row lg:col-span-5"
          >
            <div className="relative aspect-[4/5] w-full shrink-0 overflow-hidden bg-muted sm:aspect-auto sm:w-48 lg:w-44 xl:w-52">
              <Image
                src="https://res.cloudinary.com/dzk3zgcxy/image/upload/v1798128898/team/year-3/harsh-bhushan-pathak.jpg"
                alt="Harsh Bhushan Pathak"
                fill
                sizes="(min-width: 640px) 208px, 100vw"
                className="object-cover transition-transform duration-700 [transition-timing-function:var(--ease-out-expo)] group-hover:scale-[1.06]"
              />
            </div>
            <div className="flex flex-col justify-between gap-6 p-6">
              <blockquote className="text-lg leading-relaxed text-foreground">
                “Leadership is not about authority, it is about responsibility. Build people
                first, technology will follow.”
              </blockquote>
              <figcaption>
                <p className="font-semibold">Harsh Bhushan Pathak</p>
                <Eyebrow color="blue" className="mt-1.5 text-[11px]">
                  Campus Lead
                </Eyebrow>
              </figcaption>
            </div>
          </figure>

          {/* Member wall */}
          <div
            data-reveal
            style={{ "--i": 1 } as React.CSSProperties}
            className="rounded-2xl border border-border bg-card p-6 lg:col-span-7"
          >
            <Eyebrow color="green" className="text-[11px]">
              Core team
            </Eyebrow>
            <ul className="mt-5 grid grid-cols-4 gap-3 sm:grid-cols-6">
              {preview.map((m) => (
                <li
                  key={m.name}
                  data-cursor={m.name}
                  className="group relative aspect-square overflow-hidden rounded-xl bg-muted transition-[border-radius] duration-500 [transition-timing-function:var(--ease-out-expo)] hover:rounded-[50%]"
                >
                  <Image
                    src={m.image}
                    alt={m.name}
                    fill
                    sizes="(min-width: 1024px) 100px, (min-width: 640px) 16vw, 25vw"
                    className="object-cover transition-transform duration-700 [transition-timing-function:var(--ease-out-expo)] group-hover:scale-110"
                  />
                </li>
              ))}
              <li>
                <Link
                  href="/team"
                  className="flex aspect-square items-center justify-center rounded-xl border border-dashed border-border text-sm font-medium text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-link"
                  aria-label={`See all ${TEAM_SIZE} team members`}
                >
                  +{remaining}
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
