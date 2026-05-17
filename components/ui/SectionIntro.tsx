import type { SectionIntro as SectionIntroConfig } from "@/content";
import { cn } from "@/lib/classnames";

type SectionIntroProps = {
  intro: SectionIntroConfig;
  align?: "left" | "center";
  className?: string;
};

export function SectionIntro({ intro, align = "left", className }: SectionIntroProps) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      {intro.eyebrow ? <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-accent-deep">{intro.eyebrow}</p> : null}
      <h2 className="break-words text-2xl font-semibold leading-tight text-graphite sm:text-4xl">{intro.title}</h2>
      {intro.body ? <p className="mt-4 text-base leading-7 text-muted sm:text-lg">{intro.body}</p> : null}
    </div>
  );
}
