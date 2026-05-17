import type { LandingContent } from "@/content";
import { SectionIntro } from "@/components/ui/SectionIntro";

type ResultCardsProps = {
  results: LandingContent["results"];
};

export function ResultCards({ results }: ResultCardsProps) {
  return (
    <section className="py-14 sm:py-20">
      <div className="section-shell">
        <SectionIntro intro={results.intro} />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {results.items.map((item, index) => (
            <article key={item} className="soft-card rounded-card p-5 transition motion-safe:hover:-translate-y-0.5">
              <span className="text-sm font-bold text-accent-deep">{String(index + 1).padStart(2, "0")}</span>
              <p className="mt-3 text-base font-semibold leading-7 text-graphite">{item}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
