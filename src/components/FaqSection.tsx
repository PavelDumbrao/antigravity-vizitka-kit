import { useState } from 'react';
import { Minus, Plus } from '@phosphor-icons/react';
import { SITE_CONTENT } from '../content/site';

export function FaqSection() {
  const { faq } = SITE_CONTENT;
  const [openId, setOpenId] = useState<string | null>(faq.items[0]?.id ?? null);

  return (
    <section
      id="faq"
      data-section-reveal
      className="border-t border-[var(--border-subtle)] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="text-3xl font-semibold tracking-tight leading-tight text-[var(--text-primary)] sm:text-4xl">
              {faq.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
              {faq.lead}
            </p>
          </div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
              {faq.items.map((item) => {
                const isOpen = openId === item.id;
                const panelId = `${item.id}-panel`;
                return (
                  <div key={item.id} className="py-2">
                    <h3>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenId(isOpen ? null : item.id)}
                        className="flex min-h-[52px] w-full items-center justify-between gap-4 py-3 text-left text-base font-medium text-[var(--text-primary)] transition-colors hover:text-[var(--accent)] sm:text-lg"
                      >
                        <span>{item.question}</span>
                        <span
                          aria-hidden="true"
                          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)]"
                        >
                          {isOpen ? <Minus size={15} weight="regular" /> : <Plus size={15} weight="regular" />}
                        </span>
                      </button>
                    </h3>
                    {isOpen && (
                      <div
                        id={panelId}
                        className="pb-4 pr-10 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base"
                      >
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
