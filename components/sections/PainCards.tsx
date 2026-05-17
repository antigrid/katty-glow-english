import type { LandingContent } from "@/content";
import { SectionIntro } from "@/components/ui/SectionIntro";

type PainCardsProps = {
  pains: LandingContent["pains"];
};

export function PainCards({ pains }: PainCardsProps) {
  return (
    <section className="py-14 sm:py-20">
      <div className="section-shell">
        <SectionIntro intro={pains.intro} align="center" />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {pains.items.map((item) => (
            <article key={item.title} className="soft-card rounded-card p-5 transition motion-safe:hover:-translate-y-0.5">
              <h3 className="text-lg font-semibold text-graphite">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-muted">{item.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
