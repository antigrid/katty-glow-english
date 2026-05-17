import Image from "next/image";
import type { AuthorConfig } from "@/content";
import { SectionIntro } from "@/components/ui/SectionIntro";

type AuthorSectionProps = {
  author: AuthorConfig;
};

export function AuthorSection({ author }: AuthorSectionProps) {
  return (
    <section className="py-14 sm:py-20">
      <div className="section-shell grid items-center gap-8 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="soft-card mx-auto w-full max-w-[28rem] overflow-hidden rounded-[2rem] p-3 lg:max-w-none">
          <Image
            src={author.media.src}
            alt={author.media.alt}
            width={720}
            height={820}
            sizes="(min-width: 1024px) 420px, (min-width: 640px) 448px, calc(100vw - 3rem)"
            className="aspect-[4/5] w-full rounded-[1.45rem] object-cover"
          />
        </div>
        <div className="min-w-0">
          <SectionIntro intro={author.intro} />
          <div className="mt-6 space-y-4 text-base leading-7 text-muted">
            {author.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            {author.highlights.map((item) => (
              <span key={item} className="rounded-full bg-white px-4 py-2 text-sm font-semibold leading-snug text-graphite shadow-card">
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
