import type { ReactNode } from "react";

export function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: ReactNode;
}) {
  return (
    <main className="portfolio portfolio-page">
      <article className="portfolio-wrap portfolio-legal">
        <header className="mb-10 border-b border-[var(--pf-border)] pb-8">
          <p className="portfolio-kicker">Information / Legal</p>
          <h1>{title}</h1>
          <p className="mt-3 text-sm text-[var(--pf-muted)]">Last updated {updated}</p>
        </header>
        <div className="legal-prose space-y-6 [&_h2]:mt-10 [&_h2]:font-display [&_h2]:font-bold [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
          {children}
        </div>
      </article>
    </main>
  );
}
