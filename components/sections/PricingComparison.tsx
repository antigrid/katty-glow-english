import type { PricingComparisonConfig } from "@/content";
import { SectionIntro } from "@/components/ui/SectionIntro";

type PricingComparisonProps = {
  comparison: PricingComparisonConfig;
};

export function PricingComparison({ comparison }: PricingComparisonProps) {
  return (
    <section className="py-14 sm:py-20">
      <div className="section-shell">
        <SectionIntro intro={comparison.intro} />
        <div className="mt-8 grid gap-4 md:hidden">
          {comparison.rows.map((row) => (
            <article key={row.feature} className="soft-card rounded-card p-4">
              <h3 className="text-base font-semibold leading-6 text-graphite">{row.feature}</h3>
              <dl className="mt-4 grid gap-3">
                {comparison.columns.map((column) => (
                  <div key={column.id} className="grid grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)] gap-3 border-t border-accent/10 pt-3">
                    <dt className="text-sm font-semibold leading-5 text-graphite">{column.label}</dt>
                    <dd className="text-sm leading-5 text-muted">{row.values[column.id]}</dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>
        <div className="soft-card mt-8 hidden overflow-hidden rounded-card md:block">
          <table className="w-full min-w-[720px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-accent/10">
                <th className="p-4 font-semibold text-graphite" />
                {comparison.columns.map((column) => (
                  <th key={column.id} className="p-4 font-semibold text-graphite">
                    {column.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {comparison.rows.map((row) => (
                <tr key={row.feature} className="border-b border-accent/10 last:border-b-0">
                  <th className="p-4 font-medium text-graphite">{row.feature}</th>
                  {comparison.columns.map((column) => (
                    <td key={column.id} className="p-4 text-muted">
                      {row.values[column.id]}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
