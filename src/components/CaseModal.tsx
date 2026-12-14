import { useEffect, useRef } from 'react';
import { Check, X } from '@phosphor-icons/react';
import type { CaseStudy } from '../content/site';

interface CaseModalProps {
  item: CaseStudy | null;
  onClose: () => void;
}

export function CaseModal({ item, onClose }: CaseModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!item) return;

    const previousFocus = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      previousFocus?.focus?.();
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="surface-card max-h-[90dvh] w-full max-w-2xl overflow-y-auto rounded-2xl p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-xs text-[var(--text-muted)]">
              {item.client} / {item.year} / {item.duration}
            </p>
            <h3
              id="case-modal-title"
              className="mt-2 text-2xl font-semibold tracking-tight text-[var(--text-primary)]"
            >
              {item.title}
            </h3>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Закрыть разбор кейса"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
          >
            <X size={18} weight="regular" />
          </button>
        </div>

        <img
          src={item.image}
          alt={item.imageAlt}
          className="mt-6 aspect-[16/10] w-full rounded-2xl object-cover"
        />

        <div className="mt-6 space-y-5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
          <div>
            <h4 className="font-display text-sm font-semibold text-[var(--text-primary)]">Задача</h4>
            <p className="mt-1">{item.challenge}</p>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold text-[var(--text-primary)]">Решение</h4>
            <p className="mt-1">{item.solution}</p>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold text-[var(--text-primary)]">Результат</h4>
            <p className="mt-1">{item.outcome}</p>
          </div>

          <div className="border-t border-[var(--border-subtle)] pt-4">
            <h4 className="font-display text-sm font-semibold text-[var(--text-primary)]">
              Что вошло в поставку
            </h4>
            <ul className="mt-3 space-y-2">
              {item.deliverables.map((deliverable) => (
                <li key={deliverable} className="flex items-center gap-2.5 text-sm text-[var(--text-primary)]">
                  <Check size={16} weight="regular" className="shrink-0 text-[var(--accent)]" aria-hidden="true" />
                  <span>{deliverable}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
