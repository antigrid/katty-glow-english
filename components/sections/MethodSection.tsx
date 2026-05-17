import type { MethodConfig } from "@/content";
import { SectionIntro } from "@/components/ui/SectionIntro";

type MethodSectionProps = {
  method: MethodConfig;
};

export function MethodSection({ method }: MethodSectionProps) {
  return (
    <section id="method" className="py-14 sm:py-20">
      <div className="section-shell">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="min-w-0">
            <SectionIntro intro={method.intro} />
            <p className="mt-6 rounded-card bg-accent-soft px-5 py-4 text-base font-semibold leading-7 text-accent-deep">
              {method.formula}
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {method.steps.map((step) => (
              <article key={step.label} className="soft-card rounded-card p-5 transition motion-safe:hover:-translate-y-0.5">
                <span className="text-sm font-bold text-accent-deep">{step.label}</span>
                <h3 className="mt-3 text-xl font-semibold text-graphite">{step.title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted">{step.body}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
