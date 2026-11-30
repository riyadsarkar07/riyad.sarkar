import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { caseStudies, publicCases } from "@/data/portfolio";
export const metadata = buildMetadata({title:"Work & Case Studies",description:"Source-backed technical work and evidence-led case study notes.",path:"/work"});
export default function WorkPage(){
  return <main className="portfolio pt-28 pb-16"><div className="portfolio-wrap"><p className="portfolio-kicker">Evidence index</p><h1 className="portfolio-heading">Work &amp; case studies</h1><p className="portfolio-copy">Technical projects and sanitised evidence. No confidential client information or unverified outcomes are published.</p><div className="mt-8 grid gap-4 md:grid-cols-2">{publicCases(caseStudies).map(item=><article key={item.slug} className="portfolio-card"><p className="text-sm text-[var(--pf-accent)]">{item.type}</p><h2 className="mt-3 text-2xl font-semibold">{item.title}</h2><p className="portfolio-copy mt-3">{item.summary}</p><p className="mt-4 text-sm text-[var(--pf-muted)]">{item.status}</p><Link className="portfolio-link mt-4" href={"/work/"+item.slug}>View evidence</Link></article>)}</div><p className="portfolio-copy mt-8">Recovery case studies: awaiting owner-approved, redacted evidence. No fictional incidents are listed.</p></div></main>;
}
