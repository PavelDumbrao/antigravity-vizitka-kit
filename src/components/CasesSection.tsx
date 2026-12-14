import { ArrowUpRight } from '@phosphor-icons/react';
import { SITE_CONTENT, type CaseStudy } from '../content/site';

interface CasesSectionProps {
  onSelectCase: (item: CaseStudy) => void;
}

export function CasesSection({ onSelectCase }: CasesSectionProps) {
  const { cases } = SITE_CONTENT;
  const featured = cases.items.find((item) => item.featured) ?? cases.items[0];
  const secondary = cases.items.filter((item) => item.id !== featured.id);

  return (
    <section
      id="cases"
      data-section-reveal
      className="border-t border-[var(--border-subtle)] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-tight leading-tight text-[var(--text-primary)] sm:text-4xl">
            {cases.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
            {cases.lead}
          </p>
        </div>

        <div className="mt-12 space-y-8">
          <article className="surface-card overflow-hidden rounded-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <img
                  src={featured.image}
                  alt={featured.imageAlt}
                  loading="lazy"
                  className="aspect-[16/10] h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5 lg:p-10">
                <div>
                  <p className="font-mono text-xs text-[var(--text-muted)]">
                    {featured.client} / {featured.year}
                  </p>
                  <h3 className="mt-3 text-2xl font-semibold tracking-tight leading-snug text-[var(--text-primary)]">
                    {featured.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                    {featured.summary}
                  </p>
                </div>

                <div className="mt-8 flex items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-5">
                  <span className="text-xs font-medium text-[var(--text-muted)]">{featured.duration}</span>
                  <button
                    type="button"
                    onClick={() => onSelectCase(featured)}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[var(--border-strong)] px-4 text-sm font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-subtle)] whitespace-nowrap"
                  >
                    <span>Разобрать кейс</span>
                    <ArrowUpRight size={16} weight="regular" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </article>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {secondary.map((item) => (
              <article key={item.id} className="surface-card flex flex-col overflow-hidden rounded-2xl">
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                  <div>
                    <p className="font-mono text-xs text-[var(--text-muted)]">
                      {item.client} / {item.year}
                    </p>
                    <h3 className="mt-3 text-xl font-semibold tracking-tight leading-snug text-[var(--text-primary)]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {item.summary}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-4">
                    <span className="text-xs font-medium text-[var(--text-muted)]">{item.duration}</span>
                    <button
                      type="button"
                      onClick={() => onSelectCase(item)}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[var(--border-strong)] px-4 text-sm font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-subtle)] whitespace-nowrap"
                    >
                      <span>Подробнее</span>
                      <ArrowUpRight size={16} weight="regular" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
