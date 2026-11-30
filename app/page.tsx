import Link from "next/link";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Fingerprint,
  KeyRound,
  LockKeyhole,
  ShieldCheck,
} from "lucide-react";
import { Hero } from "@/components/sections/hero";
import { Contact } from "@/components/sections/contact";
import { HashScroll } from "@/components/effects/hash-scroll";
import { caseStudies, coreServices, publicCases } from "@/data/portfolio";
import { blogPosts } from "@/data/content";

const serviceIcons = [KeyRound, ShieldCheck, Fingerprint, LockKeyhole, Activity];
const methodSteps = [
  ["Confirm authority", "Establish account ownership or legitimate delegated authority before any work begins."],
  ["Assess the incident", "Review the issue, available evidence and immediate risks without collecting account secrets."],
  ["Use official routes", "Follow platform-approved recovery procedures and explain constraints clearly."],
  ["Strengthen access", "Review sessions, recovery channels, MFA and permissions to reduce repeat compromise."],
];

export default function HomePage() {
  const work = publicCases(caseStudies);

  return (
    <main className="portfolio">
      <HashScroll />
      <Hero />

      <section className="portfolio-strip" aria-label="Practice focus">
        <div className="portfolio-wrap portfolio-strip-grid">
          <span className="portfolio-strip-label">Practice focus</span>
          <span className="portfolio-strip-item"><KeyRound aria-hidden="true" /> Authorised recovery</span>
          <span className="portfolio-strip-item"><ShieldCheck aria-hidden="true" /> Account hardening</span>
          <span className="portfolio-strip-item"><Activity aria-hidden="true" /> Incident triage</span>
        </div>
      </section>

      <section id="work" className="portfolio-section">
        <div className="portfolio-wrap">
          <div className="portfolio-section-head">
            <div>
              <p className="portfolio-kicker">01 / Selected work</p>
              <h2 className="portfolio-heading">Built with care. Documented with evidence.</h2>
              <p className="portfolio-copy portfolio-section-intro">
                A look at the technical work behind my practice. Public case studies are limited to
                projects with source material that can be reviewed; private client details are never
                used as decoration.
              </p>
            </div>
            <Link href="/work" className="portfolio-text-link">
              Explore all work <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-5">
            {work.map((item) => (
              <article className="portfolio-project-card" key={item.slug}>
                <div className="portfolio-project-content">
                  <div className="portfolio-project-meta">
                    <span>Technical project</span>
                    <span className="portfolio-project-status">Source available · runtime validation pending</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.summary}</p>
                  <div className="portfolio-tags">
                    {item.tools.map((tool) => <span className="portfolio-tag" key={tool}>{tool}</span>)}
                  </div>
                  <Link href={"/work/" + item.slug} className="portfolio-text-link">
                    Read project notes <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </div>
                <div className="portfolio-project-art" aria-label="Illustration of the portfolio support portal architecture">
                  <div className="portfolio-system-window">
                    <div className="portfolio-system-top">
                      <span className="portfolio-system-lights" aria-hidden="true"><i /><i /><i /></span>
                      <span>PROJECT / SYSTEM OVERVIEW</span>
                      <span>01 — 04</span>
                    </div>
                    <div className="portfolio-system-body">
                      <div className="portfolio-system-node">
                        <span>01</span><div><strong>Public portfolio</strong><small>Next.js · App Router</small></div>
                      </div>
                      <div className="portfolio-system-connector" />
                      <div className="portfolio-system-node">
                        <span>02</span><div><strong>Authenticated portal</strong><small>Supabase Auth · protected routes</small></div>
                      </div>
                      <div className="portfolio-system-connector" />
                      <div className="portfolio-system-node">
                        <span>03</span><div><strong>Support &amp; appointments</strong><small>Requests · messages · scheduling</small></div>
                      </div>
                      <div className="portfolio-system-connector" />
                      <div className="portfolio-system-node">
                        <span>04</span><div><strong>Role-aware administration</strong><small>Server checks · database policies</small></div>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
          {work.length === 0 && <p className="portfolio-copy">Project evidence is being prepared for publication.</p>}
        </div>
      </section>

      <section id="services" className="portfolio-section portfolio-section-muted">
        <div className="portfolio-wrap">
          <div className="portfolio-section-head">
            <div>
              <p className="portfolio-kicker">02 / Services</p>
              <h2 className="portfolio-heading">Practical support. Clear boundaries.</h2>
              <p className="portfolio-copy portfolio-section-intro">
                Support is provided only to account owners or people with legitimate authority.
                Every engagement starts with scope and evidence, not promises.
              </p>
            </div>
            <Link href="/consultation" className="portfolio-text-link">
              Discuss your situation <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <div className="portfolio-service-grid">
            {coreServices.map((item, index) => {
              const Icon = serviceIcons[index % serviceIcons.length];
              return (
                <article className="portfolio-card portfolio-service-card" key={item.title}>
                  <span className="portfolio-card-icon"><Icon aria-hidden="true" /></span>
                  <span className="portfolio-card-index">0{index + 1} / SERVICE</span>
                  <h3 className="mt-3">{item.title}</h3>
                  <p className="portfolio-copy">{item.description}</p>
                </article>
              );
            })}
          </div>
          <p className="portfolio-copy mt-6">
            I do not offer authentication bypass, platform insider access, legal representation or
            guaranteed verification badges.
          </p>
        </div>
      </section>

      <section id="method" className="portfolio-method-section">
        <div className="portfolio-wrap">
          <p className="portfolio-kicker">03 / Method</p>
          <h2 className="portfolio-heading">A careful process, from first review to safer access.</h2>
          <p className="portfolio-copy portfolio-section-intro">
            The process stays transparent: you know what is being reviewed, which official options
            are available and where a platform decision is outside anyone&apos;s control.
          </p>
          <div className="portfolio-method-grid">
            {methodSteps.map(([title, description], index) => (
              <article className="portfolio-method-card" key={title}>
                <span className="portfolio-card-index">0{index + 1}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="portfolio-section">
        <div className="portfolio-wrap portfolio-about-grid">
          <div>
            <p className="portfolio-kicker">04 / About</p>
            <h2 className="portfolio-heading">Technology matters. Trust matters more.</h2>
            <p className="portfolio-copy portfolio-section-intro">
              I&apos;m Riyad Sarkar, an independent cybersecurity practitioner based in Bangladesh.
              My work focuses on authorised digital-account recovery, incident triage and practical
              account security for individuals and small organisations.
            </p>
            <p className="portfolio-copy mt-4">
              This portfolio documents technical projects, practical security writing and — when
              suitable evidence and consent are available — carefully sanitised case studies. I do
              not publish invented outcomes, confidential client information or credentials that
              cannot be verified.
            </p>
            <Link href="/blog" className="portfolio-text-link mt-5">
              Read technical notes <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <aside className="portfolio-about-aside">
            <p className="portfolio-kicker">Practice principles</p>
            <div className="portfolio-principle">
              <ShieldCheck aria-hidden="true" />
              <div><strong>Ownership comes first</strong><small>Work is limited to accounts and assets you own or are authorised to manage.</small></div>
            </div>
            <div className="portfolio-principle">
              <Fingerprint aria-hidden="true" />
              <div><strong>Evidence over assumptions</strong><small>Recommendations are based on available facts and documented limitations.</small></div>
            </div>
            <div className="portfolio-principle">
              <LockKeyhole aria-hidden="true" />
              <div><strong>Privacy by default</strong><small>Passwords, one-time codes and recovery codes should never be shared.</small></div>
            </div>
          </aside>
        </div>
      </section>

      <section id="writing" className="portfolio-section portfolio-section-muted">
        <div className="portfolio-wrap">
          <div className="portfolio-section-head">
            <div>
              <p className="portfolio-kicker">05 / Writing</p>
              <h2 className="portfolio-heading">Notes for a safer digital life.</h2>
              <p className="portfolio-copy portfolio-section-intro">
                Practical guidance on account security, recovery routes and digital identity.
                Platform procedures can change, so official references are included where relevant.
              </p>
            </div>
            <Link href="/blog" className="portfolio-text-link">
              Browse all writing <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <div className="portfolio-writing-grid">
            {blogPosts.slice(0, 3).map((post) => (
              <article className="portfolio-writing-card" key={post.slug}>
                <small><BookOpen size={13} className="mr-1 inline" aria-hidden="true" /> {post.category}</small>
                <h3><Link href={"/blog/" + post.slug}>{post.title}</Link></h3>
                <p>{post.excerpt}</p>
                <Link href={"/blog/" + post.slug} className="portfolio-text-link">
                  Read note <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <div className="portfolio-contact-section">
        <Contact />
      </div>
    </main>
  );
}
