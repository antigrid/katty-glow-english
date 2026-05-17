type TrustStripProps = {
  items: string[];
};

export function TrustStrip({ items }: TrustStripProps) {
  return (
    <section aria-label="Trust proof" className="py-4">
      <div className="section-shell">
        <div className="soft-card grid gap-2 rounded-card p-3 sm:grid-cols-2 lg:grid-cols-5">
          {items.map((item) => (
            <div key={item} className="rounded-2xl bg-white/70 px-4 py-3 text-center text-sm font-semibold text-graphite">
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
