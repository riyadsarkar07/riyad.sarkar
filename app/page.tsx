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
import { Reveal, RevealGroup, RevealItem } from "@/components/effects/reveal";
import { TiltCard } from "@/components/effects/tilt-card";
import { caseStudies, coreServices, publicCases } from "@/data/portfolio";
import { blogPosts } from "@/data/content";

const serviceIcons = [KeyRound, ShieldCheck, Fingerprint, LockKeyhole, Activity];
const methodSteps = [
  ["Confirm authority", "Establish account ownership or legitimate delegated authority before any work begins."],
  ["Assess the incident", "Review the issue, available evidence and immediate risks without collecting account secrets."],
  ["Use official routes", "Follow platform-approved recovery procedures and explain constraints clearly."],
  ["Strengthen access", "Review sessions, recovery channels, MFA and permissions to reduce repeat compromise."],
];

function SectionIntro({
  index,
  eyebrow,
  title,
  description,
  link,
}: {
  index: string;
  eyebrow: string;
  title: string;
  description: string;
  link?: { href: string; label: string };
}) {
  return (
    <Reveal className="portfolio-section-head">
      <div>
        <p className="portfolio-kicker">{index} / {eyebrow}</p>
        <h2 className="portfolio-heading">{title}</h2>
        <p className="portfolio-copy portfolio-section-intro">{description}</p>
      </div>
      {link ? (
        <Link href={link.href} className="portfolio-text-link">
          {link.label} <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      ) : null}
    </Reveal>
  );
}

export default function HomePage() {
  const work = publicCases(caseStudies);

  return (
    <main className="portfolio portfolio-home">
      <HashScroll />
      <Hero />

      <section className="portfolio-strip" aria-label="Practice focus">
        <div className="portfolio-wrap portfolio-strip-grid">
          <span className="portfolio-strip-label">Practice focus</span>
          <RevealGroup className="portfolio-strip-items">
            <RevealItem><span className="portfolio-strip-item"><KeyRound aria-hidden="true" /> Authorised recovery</span></RevealItem>
            <RevealItem><span className="portfolio-strip-item"><ShieldCheck aria-hidden="true" /> Account hardening</span></RevealItem>
            <RevealItem><span className="portfolio-strip-item"><Activity aria-hidden="true" /> Incident triage</span></RevealItem>
          </RevealGroup>
        </div>
      </section>

      <section id="work" className="portfolio-section">
        <div className="portfolio-wrap">
          <SectionIntro
            index="01"
            eyebrow="Selected work"
            title="Built with care. Documented with evidence."
            description="A look at the technical work behind my practice. Public case studies are limited to projects with source material that can be reviewed; private client details are never used as decoration."
            link={{ href: "/work", label: "Explore all work" }}
          />

          <RevealGroup className="grid gap-5">
            {work.map((item) => (
              <RevealItem key={item.slug}>
                <TiltCard className="portfolio-project-card" maxTilt={2.8}>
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
                    <div className="portfolio-project-art-orbit" aria-hidden />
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
                </TiltCard>
              </RevealItem>
            ))}
          </RevealGroup>
          {work.length === 0 && <p className="portfolio-copy">Project evidence is being prepared for publication.</p>}
        </div>
      </section>

      <section id="services" className="portfolio-section portfolio-section-muted">
        <div className="portfolio-wrap">
          <SectionIntro
            index="02"
            eyebrow="Services"
            title="Practical support. Clear boundaries."
            description="Support is provided only to account owners or people with legitimate authority. Every engagement starts with scope and evidence, not promises."
            link={{ href: "/consultation", label: "Discuss your situation" }}
          />
          <RevealGroup className="portfolio-service-grid">
            {coreServices.map((item, index) => {
              const Icon = serviceIcons[index % serviceIcons.length];
              return (
                <RevealItem key={item.title}>
                  <TiltCard className="portfolio-card portfolio-service-card" maxTilt={5}>
                    <span className="portfolio-card-icon"><Icon aria-hidden="true" /></span>
                    <span className="portfolio-card-index">0{index + 1} / SERVICE</span>
                    <h3 className="mt-3">{item.title}</h3>
                    <p className="portfolio-copy">{item.description}</p>
                    <span className="portfolio-service-arrow"><ArrowUpRight size={17} aria-hidden="true" /></span>
                  </TiltCard>
                </RevealItem>
              );
            })}
          </RevealGroup>
          <Reveal delay={0.15}>
            <p className="portfolio-copy mt-6 portfolio-disclaimer">
              I do not offer authentication bypass, platform insider access, legal representation or guaranteed verification badges.
            </p>
          </Reveal>
        </div>
      </section>

      <section id="method" className="portfolio-method-section">
        <div className="portfolio-wrap">
          <SectionIntro
            index="03"
            eyebrow="Method"
            title="A careful process, from first review to safer access."
            description="The process stays transparent: you know what is being reviewed, which official options are available and where a platform decision is outside anyone's control."
          />
          <RevealGroup className="portfolio-method-grid">
            {methodSteps.map(([title, description], index) => (
              <RevealItem key={title}>
                <TiltCard className="portfolio-method-card" maxTilt={4}>
                  <span className="portfolio-card-index">0{index + 1}</span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <span className="portfolio-method-line" aria-hidden />
                </TiltCard>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <section id="about" className="portfolio-section">
        <div className="portfolio-wrap portfolio-about-grid">
          <Reveal>
            <div>
              <p className="portfolio-kicker">04 / About</p>
              <h2 className="portfolio-heading">Technology matters. Trust matters more.</h2>
              <p className="portfolio-copy portfolio-section-intro">
                I'm Riyad Sarkar, an independent cybersecurity practitioner based in Bangladesh. My work focuses on authorised digital-account recovery, incident triage and practical account security for individuals and small organisations.
              </p>
              <p className="portfolio-copy mt-4">
                This portfolio documents technical projects, practical security writing and — when suitable evidence and consent are available — carefully sanitised case studies. I do not publish invented outcomes, confidential client information or credentials that cannot be verified.
              </p>
              <Link href="/blog" className="portfolio-text-link mt-5">
                Read technical notes <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
          <Reveal delay={0.16}>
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
          </Reveal>
        </div>
      </section>

      <section id="writing" className="portfolio-section portfolio-section-muted">
        <div className="portfolio-wrap">
          <SectionIntro
            index="05"
            eyebrow="Writing"
            title="Notes for a safer digital life."
            description="Practical guidance on account security, recovery routes and digital identity. Platform procedures can change, so official references are included where relevant."
            link={{ href: "/blog", label: "Browse all writing" }}
          />
          <RevealGroup className="portfolio-writing-grid">
            {blogPosts.slice(0, 3).map((post) => (
              <RevealItem key={post.slug}>
                <TiltCard className="portfolio-writing-card" maxTilt={3.5}>
                  <small><BookOpen size={13} className="mr-1 inline" aria-hidden="true" /> {post.category}</small>
                  <h3><Link href={"/blog/" + post.slug}>{post.title}</Link></h3>
                  <p>{post.excerpt}</p>
                  <Link href={"/blog/" + post.slug} className="portfolio-text-link">
                    Read note <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </TiltCard>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <div className="portfolio-contact-section">
        <Contact />
      </div>
    </main>
  );
}
