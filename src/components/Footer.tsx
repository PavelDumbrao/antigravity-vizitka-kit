import { SITE_CONTENT } from '../content/site';

export function Footer() {
  const { brand, nav } = SITE_CONTENT;

  return (
    <footer className="border-t border-[var(--border-subtle)] py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <p className="text-sm font-medium text-[var(--text-primary)]">{brand.copyright}</p>
          <p className="mt-1 text-xs text-[var(--text-muted)]">{brand.city}</p>
        </div>

        <nav aria-label="Навигация в подвале" className="flex flex-wrap items-center gap-6">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] whitespace-nowrap"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
