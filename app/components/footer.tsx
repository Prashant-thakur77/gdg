import Image from "next/image";
import Link from "next/link";
import {
  IconBrandGithub,
  IconBrandInstagram,
  IconBrandLinkedin,
  IconMail,
} from "@tabler/icons-react";
import { FooterWordmark } from "./footer-wordmark";

const CONTAINER = "mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8";

const socials = [
  { label: "GitHub", href: "https://github.com/GDSC-NITH", Icon: IconBrandGithub },
  {
    label: "Instagram",
    href: "https://www.instagram.com/nith_gdgl?igsh=MXNkODU4bGh1eGo1NQ==",
    Icon: IconBrandInstagram,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/dsc-nit-hamirpur/",
    Icon: IconBrandLinkedin,
  },
  { label: "Email", href: "mailto:gdscnith@gmail.com", Icon: IconMail },
];

const columns: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Explore",
    links: [
      { label: "Home", href: "/#home" },
      { label: "About", href: "/#about" },
      { label: "Events", href: "/events" },
      { label: "Team", href: "/team" },
    ],
  },
  {
    title: "Get involved",
    links: [
      { label: "Projects", href: "/projects" },
      { label: "GitHub", href: "https://github.com/GDSC-NITH" },
    ],
  },
  {
    title: "Contact",
    links: [
      { label: "Contact us", href: "/contact" },
      { label: "gdscnith@gmail.com", href: "mailto:gdscnith@gmail.com" },
      { label: "Instagram", href: socials[1].href },
      { label: "LinkedIn", href: socials[2].href },
    ],
  },
];

const isExternal = (href: string) => href.startsWith("http");

const linkClass =
  "rounded-sm text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-link";

export default function Footer() {
  return (
    <footer id="contact" className="scroll-mt-20 bg-background">
      <div className={`${CONTAINER} pt-12`}>
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link href="/" className="inline-flex items-center gap-3">
              <Image
                src="/assets/gdgLogo.gif"
                alt=""
                width={36}
                height={36}
                unoptimized
                className="size-9 object-contain"
              />
              <span className="flex flex-col leading-tight">
                <span className="text-lg font-bold tracking-tight">GDG NIT Hamirpur</span>
                <span className="text-xs text-muted-foreground">Affiliated with GDG Ludhiana</span>
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground">
              A community of student developers at NIT Hamirpur who learn, build and ship
              together.
            </p>
            <ul className="mt-6 flex gap-2">
              {socials.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    aria-label={label}
                    {...(isExternal(href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="flex size-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-link"
                  >
                    <Icon className="size-[18px]" stroke={1.75} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav
            aria-label="Footer"
            className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7"
          >
            {columns.map((col) => (
              <div key={col.title}>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                  {col.title}
                </p>
                <ul className="mt-4 space-y-3">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      {isExternal(l.href) || l.href.startsWith("mailto:") ? (
                        <a
                          href={l.href}
                          className={linkClass}
                          {...(isExternal(l.href)
                            ? { target: "_blank", rel: "noopener noreferrer" }
                            : {})}
                        >
                          {l.label}
                        </a>
                      ) : (
                        <Link href={l.href} className={linkClass}>
                          {l.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <FooterWordmark />
      </div>

      <div>
        <div
          className={`${CONTAINER} flex flex-col gap-2 py-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between`}
        >
          <p>© {new Date().getFullYear()} GDG on Campus, NIT Hamirpur</p>
          <p className="flex items-center gap-1.5" aria-hidden>
            <span className="size-1.5 rounded-full bg-google-blue" />
            <span className="size-1.5 rounded-full bg-google-red" />
            <span className="size-1.5 rounded-full bg-google-yellow" />
            <span className="size-1.5 rounded-full bg-google-green" />
          </p>
        </div>
      </div>
    </footer>
  );
}
