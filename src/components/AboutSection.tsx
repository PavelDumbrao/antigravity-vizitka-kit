import { SITE_CONTENT } from '../content/site';

export function AboutSection() {
  const { about } = SITE_CONTENT;

  return (
    <section
      id="about"
      data-section-reveal
      className="border-t border-[var(--border-subtle)] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h2 className="text-3xl font-semibold tracking-tight leading-tight text-[var(--text-primary)] sm:text-4xl">
            {about.heading}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            {about.lead}
          </p>
        </div>

        <dl className="mt-12 grid grid-cols-1 gap-8 border-t border-[var(--border-subtle)] pt-10 md:grid-cols-3 md:gap-10">
          {about.metrics.map((metric) => (
            <div key={metric.value} className="flex flex-col gap-2">
              <dt className="font-display text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl">
                {metric.value}
              </dt>
              <dd className="max-w-[30ch] text-sm leading-relaxed text-[var(--text-secondary)]">
                {metric.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
