import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/seo";
import { caseStudies, publicCases } from "@/data/portfolio";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return publicCases(caseStudies).map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const item = publicCases(caseStudies).find((entry) => entry.slug === slug);
  return item ? buildMetadata({ title: item.title, description: item.summary, path: "/work/" + slug }) : {};
}

export default async function CasePage({ params }: Props) {
  const { slug } = await params;
  const item = publicCases(caseStudies).find((entry) => entry.slug === slug);
  if (!item) notFound();

  const blocks = [
    { title: "Context", content: item.context },
    { title: "Authorisation", content: item.authorisation },
    { title: "Problem", content: item.problem },
    { title: "Constraints", content: item.constraints },
    { title: "Investigation & method", content: item.method },
    { title: "Actions taken", content: item.actions },
    { title: "Outcome", content: item.outcome },
    { title: "Post-incident hardening / next checks", content: item.hardening },
    { title: "Limitations", content: item.limitations },
    { title: "What I learned", content: item.lessons },
  ] as const;

  return (
    <main className="portfolio portfolio-page">
      <article className="portfolio-wrap portfolio-detail-wrap">
        <Link href="/work" className="portfolio-back-link"><ArrowLeft size={15} aria-hidden="true" /> All work</Link>
        <header className="portfolio-detail-header">
          <p className="portfolio-kicker">{item.type} / Project notes</p>
          <h1>{item.title}</h1>
          <p>{item.summary}</p>
          <div className="portfolio-detail-meta">
            {item.status} · Source reviewed <time dateTime={item.lastReviewed}>{item.lastReviewed}</time>
          </div>
        </header>

        <div className="portfolio-detail-grid">
          <div>
            {blocks.map((block, index) => (
              <section className="portfolio-detail-section" key={block.title}>
                <p className="portfolio-card-index">0{index + 1} / PROJECT NOTES</p>
                <h2 className="mt-2">{block.title}</h2>
                {typeof block.content === "string" ? (
                  <p>{block.content}</p>
                ) : (
                  <ul>{block.content.map((line) => <li key={line}>{line}</li>)}</ul>
                )}
              </section>
            ))}
          </div>

          <aside className="portfolio-detail-aside">
            <div className="portfolio-card">
              <h2>Evidence</h2>
              <p>Public source references for the implementation described on this page.</p>
              <ul>
                {item.evidence.map((evidence) => (
                  <li key={evidence.url}>
                    <a href={evidence.url} target="_blank" rel="noreferrer">
                      {evidence.label} <ArrowUpRight size={13} className="inline" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
              <h2 className="mt-6">Technology</h2>
              <div className="portfolio-tags">
                {item.tools.map((tool) => <span className="portfolio-tag" key={tool}>{tool}</span>)}
              </div>
              <p className="mt-5">{item.limitations}</p>
            </div>
            <Link href="/consultation" className="portfolio-button portfolio-primary mt-4 w-full">
              Discuss a project <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </aside>
        </div>
      </article>
    </main>
  );
}
