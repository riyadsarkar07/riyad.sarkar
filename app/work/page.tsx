import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { caseStudies, publicCases } from "@/data/portfolio";

export const metadata = buildMetadata({
  title: "Work & Case Studies",
  description: "Source-backed technical work and evidence-led case study notes.",
  path: "/work",
});

export default function WorkPage() {
  const items = publicCases(caseStudies);
  return (
    <main className="portfolio portfolio-page">
      <div className="portfolio-wrap">
        <header className="portfolio-page-intro">
          <p className="portfolio-kicker">Selected work / Evidence index</p>
          <h1>Work, documented with evidence.</h1>
          <p className="portfolio-copy">
            Technical projects and carefully sanitised case notes. No confidential client
            information, invented incidents or unverified outcomes are published.
          </p>
        </header>
        <div className="portfolio-work-list">
          {items.map((item, index) => (
            <article className="portfolio-work-item" key={item.slug}>
              <div>
                <p className="portfolio-kicker">0{index + 1} / {item.type}</p>
                <h2>{item.title}</h2>
                <p>{item.summary}</p>
                <p className="mt-3 text-xs text-[var(--pf-muted)]">{item.status}</p>
                <div className="portfolio-tags">
                  {item.tools.map((tool) => <span className="portfolio-tag" key={tool}>{tool}</span>)}
                </div>
              </div>
              <Link href={"/work/" + item.slug} className="portfolio-button">
                View project <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
        <p className="portfolio-copy mt-8">
          Recovery case studies will be added only when owner-approved, redacted evidence is
          available. No fictional client stories are used to fill the page.
        </p>
      </div>
    </main>
  );
}
