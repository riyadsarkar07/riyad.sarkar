import Link from "next/link";
import { Hero } from "@/components/sections/hero";
import { Contact } from "@/components/sections/contact";
import { HashScroll } from "@/components/effects/hash-scroll";
import { caseStudies, coreServices, publicCases, publicCredentials, credentials } from "@/data/portfolio";
import { blogPosts } from "@/data/content";

export default function HomePage() {
  const work = publicCases(caseStudies);
  const verifiedCredentials = publicCredentials(credentials);
  return (
    <main className="portfolio">
      <HashScroll />
      <Hero />
      <section id="work" className="portfolio-section">
        <div className="portfolio-wrap">
          <p className="portfolio-kicker">01 / Evidence</p>
          <h2 className="portfolio-heading">Selected work</h2>
          <p className="portfolio-copy">Source-backed technical work. Recovery case studies will be added only when suitable anonymised evidence is available.</p>
          <div className="mt-7 grid gap-4 md:grid-cols-2">
            {work.map(item => (
              <article key={item.slug} className="portfolio-card">
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--pf-accent)]">{item.type}</p>
                <h3 className="mt-3 text-2xl font-semibold">{item.title}</h3>
                <p className="portfolio-copy mt-3">{item.summary}</p>
                <p className="mt-4 text-sm text-[var(--pf-muted)]">{item.status}</p>
                <Link className="portfolio-link mt-5" href={"/work/" + item.slug}>Read project notes <span aria-hidden="true">↗</span></Link>
              </article>
            ))}
          </div>
          <Link className="portfolio-link mt-6" href="/work">All work and evidence</Link>
        </div>
      </section>
      <section id="services" className="portfolio-section">
        <div className="portfolio-wrap">
          <p className="portfolio-kicker">02 / Scope</p><h2 className="portfolio-heading">Core services</h2>
          <p className="portfolio-copy">Practical support for account owners and authorised representatives.</p>
          <div className="mt-7 grid gap-4 md:grid-cols-2">{coreServices.map((item, index) => <article key={item.title} className="portfolio-card"><p className="text-sm text-[var(--pf-accent)]">0{index+1}</p><h3 className="mt-3 text-xl font-semibold">{item.title}</h3><p className="portfolio-copy mt-3">{item.description}</p></article>)}</div>
          <p className="portfolio-copy mt-6">I do not offer authentication bypass, platform insider access, legal representation or guaranteed verification badges.</p>
          <Link href="/consultation" className="portfolio-button mt-5">Discuss your case</Link>
        </div>
      </section>
      <section id="method" className="portfolio-section">
        <div className="portfolio-wrap">
          <p className="portfolio-kicker">03 / Ethics</p><h2 className="portfolio-heading">How I work</h2>
          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{[
            ["Confirm authority","Establish ownership or legitimate delegated authority and agree the scope."],
            ["Review evidence","Assess the incident, recovery channels and immediate risks without collecting secrets."],
            ["Use official paths","Follow platform-approved recovery options and communicate limitations."],
            ["Harden access","Review sessions, permissions, MFA and repeat-compromise risks after recovery."]
          ].map(([title, description],i)=><article key={title} className="portfolio-card"><p className="text-sm text-[var(--pf-accent)]">0{i+1}</p><h3 className="mt-3 text-lg font-semibold">{title}</h3><p className="portfolio-copy mt-3">{description}</p></article>)}</div>
          <p className="portfolio-copy mt-6">No recovery outcome is guaranteed. Confidential client details are not published.</p>
        </div>
      </section>
      <section id="about" className="portfolio-section">
        <div className="portfolio-wrap">
          <p className="portfolio-kicker">04 / About</p><h2 className="portfolio-heading">About Riyad</h2>
          <p className="portfolio-copy">I’m Riyad Sarkar, an independent cybersecurity practitioner based in Bangladesh. My work focuses on authorised digital-account recovery, incident triage and practical account security.</p>
          <p className="portfolio-copy mt-4">I use this site to document technical security projects, practical written guides and, when evidence and consent permit, sanitised recovery case studies and verifiable credentials. I do not accept work involving unauthorised access.</p>
        </div>
      </section>
      {verifiedCredentials.length > 0 && <section id="credentials" className="portfolio-section"><div className="portfolio-wrap"><h2 className="portfolio-heading">Credentials</h2><div className="grid gap-4 md:grid-cols-2">{verifiedCredentials.map(item => <article className="portfolio-card" key={item.verificationUrl}><h3 className="font-semibold">{item.name}</h3><p>{item.issuer} · {item.issuedDate}</p><a className="portfolio-link" href={item.verificationUrl}>View credential</a></article>)}</div></div></section>}
      <section id="blog" className="portfolio-section">
        <div className="portfolio-wrap">
          <p className="portfolio-kicker">05 / Notes</p><h2 className="portfolio-heading">Selected writing</h2>
          <p className="portfolio-copy">Practical security guidance. Platform recovery procedures can change.</p>
          <div className="mt-7 grid gap-4 md:grid-cols-3">{blogPosts.slice(0,3).map(post => <article key={post.slug} className="portfolio-card"><p className="text-xs uppercase tracking-wider text-[var(--pf-muted)]">{post.category}</p><h3 className="mt-3 text-lg font-semibold"><Link className="hover:underline" href={"/blog/"+post.slug}>{post.title}</Link></h3><p className="portfolio-copy mt-3">{post.excerpt}</p></article>)}</div>
          <Link className="portfolio-link mt-6" href="/blog">Browse writing</Link>
        </div>
      </section>
      <div className="portfolio-section"><Contact /></div>
    </main>
  );
}
