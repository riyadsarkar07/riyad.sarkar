import Link from "next/link";
import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/seo";
import { caseStudies, publicCases } from "@/data/portfolio";
type Props={params:Promise<{slug:string}>};
export function generateStaticParams(){return publicCases(caseStudies).map(item=>({slug:item.slug}));}
export async function generateMetadata({params}:Props){const {slug}=await params;const item=publicCases(caseStudies).find(c=>c.slug===slug);return item?buildMetadata({title:item.title,description:item.summary,path:"/work/"+slug}):{};}
export default async function CasePage({params}:Props){
  const {slug}=await params;const item=publicCases(caseStudies).find(c=>c.slug===slug);if(!item)notFound();
  const blocks=[["Context",item.context],["Authorisation",item.authorisation],["Problem",item.problem],["Constraints",item.constraints],["Investigation / method",item.method],["Actions taken",item.actions],["Outcome",item.outcome],["Post-incident hardening / next checks",item.hardening],["Limitations",item.limitations],["What I learned",item.lessons]] as const;
  return <main className="portfolio pt-28 pb-16"><article className="portfolio-wrap !max-w-4xl"><Link className="portfolio-link" href="/work">← All work</Link><p className="portfolio-kicker mt-6">{item.type}</p><h1 className="portfolio-heading">{item.title}</h1><p className="portfolio-copy">{item.summary}</p><p className="mt-4 text-sm text-[var(--pf-muted)]">{item.status} · Source reviewed <time dateTime={item.lastReviewed}>{item.lastReviewed}</time></p><div className="mt-8 divide-y divide-[var(--pf-border)]">{blocks.map(([title,body])=><section key={title} className="py-6"><h2 className="text-xl font-semibold">{title}</h2>{typeof body==="string"?<p className="portfolio-copy mt-3">{body}</p>:<ul className="portfolio-copy mt-3 list-disc space-y-2 pl-5">{body.map(line=><li key={line}>{line}</li>)}</ul>}</section>)}</div><section className="portfolio-card mt-6"><h2 className="text-xl font-semibold">Evidence</h2><ul className="mt-3 space-y-2">{item.evidence.map(e=><li key={e.url}><a className="portfolio-link break-words" href={e.url}>{e.label} ↗</a></li>)}</ul><h2 className="mt-6 text-xl font-semibold">Tools</h2><p className="portfolio-copy mt-3">{item.tools.join(" · ")}</p></section><Link className="portfolio-button mt-8" href="/consultation">Request a consultation</Link></article></main>;
}
