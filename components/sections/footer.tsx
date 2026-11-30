import Link from "next/link";
import { profile } from "@/data/content";
export function Footer() {
  return <footer className="portfolio border-t border-[var(--pf-border)]"><div className="portfolio-wrap flex flex-col gap-5 py-8 sm:flex-row sm:items-start sm:justify-between"><div><p className="font-display text-lg font-bold">Riyad Sarkar</p><p className="mt-2 text-sm text-[var(--pf-muted)]">Independent cybersecurity practitioner · Bangladesh</p><a className="portfolio-link mt-2 break-all" href={"mailto:"+profile.email}>{profile.email}</a></div><nav aria-label="Footer navigation" className="flex flex-wrap gap-x-4 gap-y-2 text-sm"><Link className="portfolio-nav-link" href="/work">Work</Link><Link className="portfolio-nav-link" href="/login">Client Portal</Link><Link className="portfolio-nav-link" href="/track">Track request</Link><Link className="portfolio-nav-link" href="/privacy">Privacy</Link><Link className="portfolio-nav-link" href="/terms">Terms</Link></nav></div></footer>;
}
