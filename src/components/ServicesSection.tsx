import { Check } from '@phosphor-icons/react';
import { SITE_CONTENT } from '../content/site';

export function ServicesSection() {
  const { services } = SITE_CONTENT;

  return (
    <section
      id="services"
      data-section-reveal
      className="border-t border-[var(--border-subtle)] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-tight leading-tight text-[var(--text-primary)] sm:text-4xl">
            {services.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
            {services.lead}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {services.items.map((service, index) => {
            const spanClass =
              index === 0
                ? 'lg:col-span-7'
                : index === 1
                  ? 'lg:col-span-5'
                  : 'lg:col-span-12';

            const surfaceClass =
              service.variant === 'accent'
                ? 'surface-accent'
                : service.variant === 'subtle'
                  ? 'surface-subtle'
                  : 'surface-card';

            return (
              <article
                key={service.id}
                className={`${spanClass} ${surfaceClass} flex flex-col justify-between rounded-2xl p-6 sm:p-8`}
              >
                <div className={index === 2 ? 'grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start' : ''}>
                  <div className={index === 2 ? 'lg:col-span-6' : ''}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="font-mono text-xs text-[var(--text-muted)]">{service.timeline}</span>
                      <span className="font-mono text-sm font-medium text-[var(--accent)]">
                        {service.price}
                      </span>
                    </div>

                    <h3 className="mt-4 text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
                      {service.title}
                    </h3>
                    <p className="mt-3 max-w-[54ch] text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                      {service.description}
                    </p>
                  </div>

                  <ul
                    className={
                      index === 2
                        ? 'space-y-3 border-t border-[var(--border-subtle)] pt-5 lg:col-span-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8'
                        : 'mt-6 space-y-2.5 border-t border-[var(--border-subtle)] pt-5'
                    }
                  >
                    {service.deliverables.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm leading-snug text-[var(--text-primary)]"
                      >
                        <Check
                          size={16}
                          weight="regular"
                          className="mt-0.5 shrink-0 text-[var(--accent)]"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
