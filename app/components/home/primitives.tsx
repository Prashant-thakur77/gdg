import { cn } from "@/lib/utils";

/** One width + gutter for every home section, so edges line up top to bottom. */
export const CONTAINER = "mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8";

/** Vertical rhythm shared by all content sections. */
export const SECTION = "scroll-mt-20 py-24 md:py-32";

export const GOOGLE_COLORS = {
  blue: "var(--color-google-blue)",
  red: "var(--color-google-red)",
  yellow: "var(--color-google-yellow)",
  green: "var(--color-google-green)",
} as const;

export type GoogleColor = keyof typeof GOOGLE_COLORS;

const BUTTON_BASE =
  "inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-link focus-visible:ring-offset-2 focus-visible:ring-offset-background";

export const BUTTON_PRIMARY = cn(
  BUTTON_BASE,
  "bg-link text-link-foreground hover:bg-link/90"
);

export const BUTTON_OUTLINE = cn(
  BUTTON_BASE,
  "border border-border bg-background text-foreground hover:bg-muted"
);

export function Eyebrow({
  children,
  color = "blue",
  className,
}: {
  children: React.ReactNode;
  color?: GoogleColor;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground",
        className
      )}
    >
      <span
        aria-hidden
        className="size-2 shrink-0 rounded-full"
        style={{ background: GOOGLE_COLORS[color] }}
      />
      {children}
    </p>
  );
}

/** Splits a title into masked words that slide up when the parent [data-reveal] turns .is-in */
export function SplitWords({ text }: { text: string }) {
  const words = text.split(" ");
  return (
    <>
      {words.map((word, i) => (
        <span key={i}>
          <span className="split-word">
            <span style={{ "--w": i } as React.CSSProperties}>{word}</span>
          </span>
          {i < words.length - 1 ? " " : null}
        </span>
      ))}
    </>
  );
}

export function SectionHeading({
  index,
  label,
  title,
  description,
  color,
  action,
}: {
  index: string;
  label: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  color?: GoogleColor;
  action?: React.ReactNode;
}) {
  return (
    <div data-reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        <Eyebrow color={color}>
          {index} / {label}
        </Eyebrow>
        <h2 className="mt-4 text-3xl font-bold tracking-tight text-balance sm:text-4xl md:text-5xl">
          {typeof title === "string" ? <SplitWords text={title} /> : title}
        </h2>
        {description ? (
          <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}

/** Text link with arrow, used for "see all" actions. */
export const TEXT_LINK =
  "group inline-flex items-center gap-1.5 rounded-sm text-sm font-medium text-link hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-link focus-visible:ring-offset-2 focus-visible:ring-offset-background";
