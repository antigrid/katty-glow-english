import type { FooterConfig } from "@/content";

type FooterProps = {
  footer: FooterConfig;
};

export function Footer({ footer }: FooterProps) {
  return (
    <footer className="mobile-safe-bottom border-t border-accent/10 pt-10 sm:pb-10">
      <div className="section-shell flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
        <div className="min-w-0">
          <p className="text-sm font-semibold text-graphite">{footer.copyright}</p>
          <p className="mt-3 max-w-xl text-xs leading-5 text-muted">{footer.note}</p>
        </div>
        <div className="flex flex-wrap gap-3 text-sm font-semibold">
          {footer.socialLinks.map((link) => (
            <a key={link.label} href={link.href} target="_blank" rel="noreferrer" className="focus-ring touch-target inline-flex items-center rounded-full px-2 py-1 text-accent-deep">
              {link.label}
            </a>
          ))}
          {footer.legalLinks.map((link) => (
            <a key={link.label} href={link.href} className="focus-ring touch-target inline-flex items-center rounded-full px-2 py-1 text-muted">
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
