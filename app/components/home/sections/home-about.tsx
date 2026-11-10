import { GitPullRequest, Presentation, Trophy, Users } from "lucide-react";
import { AboutVideo } from "../about-video";
import { CONTAINER, GOOGLE_COLORS, SECTION, SectionHeading, type GoogleColor } from "../primitives";

const VIDEO_SRC = "https://fyv51nxvng.ufs.sh/f/HcwcjQbuobknUhmjV2wohSYpPv6swAq9aJ07bftuTIEH81iK";

const pillars: {
  title: string;
  body: string;
  Icon: typeof Users;
  color: GoogleColor;
}[] = [
  {
    title: "Workshops",
    body: "Hands-on sessions on web, cloud, AI, Web3 and the tools developers use every day.",
    Icon: Presentation,
    color: "blue",
  },
  {
    title: "Hackathons",
    body: "From Smart India Hackathon prep to HackSecure and cryptex CTF, we compete and organise.",
    Icon: Trophy,
    color: "red",
  },
  {
    title: "Open source",
    body: "Git workflows, first pull requests and preparation for GSoC and similar programs.",
    Icon: GitPullRequest,
    color: "yellow",
  },
  {
    title: "Community",
    body: "Peer mentoring, orientation for first-years and a network that lasts beyond campus.",
    Icon: Users,
    color: "green",
  },
];

export function HomeAbout() {
  return (
    <section id="about" className={SECTION}>
      <div className={CONTAINER}>
        <SectionHeading
          index="01"
          label="About"
          color="blue"
          title="A community of student developers"
        />

        <div className="mt-12 grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <div
            data-reveal
            className="space-y-5 text-base leading-relaxed text-muted-foreground md:text-lg lg:col-span-5"
          >
            <p>
              Google Developer Groups on Campus are university communities for students
              interested in Google developer technologies. Every branch and every year is
              welcome, as long as you want to grow as a developer.
            </p>
            <p>
              At NIT Hamirpur we are affiliated with GDG Ludhiana and part of a global
              network of developers who care about learning, building and sharing.
            </p>
          </div>
          <div data-reveal style={{ "--i": 1 } as React.CSSProperties} className="lg:col-span-7">
            <AboutVideo src={VIDEO_SRC} />
          </div>
        </div>

        <ul className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map(({ title, body, Icon, color }, i) => (
            <li key={title} data-reveal style={{ "--i": i } as React.CSSProperties}>
              <div
                className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition-[border-color,translate] duration-500 [transition-timing-function:var(--ease-out-expo)] hover:-translate-y-1 hover:border-[color:var(--c)]"
                style={{ "--c": GOOGLE_COLORS[color] } as React.CSSProperties}
              >
                <span
                  aria-hidden
                  className="flex size-11 items-center justify-center rounded-xl transition-transform duration-500 [transition-timing-function:var(--ease-out-expo)] group-hover:-rotate-6 group-hover:scale-110"
                  style={{
                    color: GOOGLE_COLORS[color],
                    background: `color-mix(in srgb, ${GOOGLE_COLORS[color]} 12%, transparent)`,
                  }}
                >
                  <Icon className="size-5" />
                </span>
                <h3 className="mt-5 text-lg font-semibold tracking-tight">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
