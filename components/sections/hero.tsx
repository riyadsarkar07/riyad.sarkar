import Image from "next/image";
import Link from "next/link";
import { profile } from "@/data/content";

export function Hero() {
  return (
    <section id="home" className="portfolio-hero">
      <div className="portfolio-wrap grid items-center gap-10 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,0.75fr)]">
        <div>
          <p className="portfolio-kicker">Independent practice · Bangladesh</p>
          <h1 className="mt-5 text-4xl font-bold leading-tight sm:text-6xl lg:text-7xl">Riyad Sarkar</h1>
          <p className="mt-4 max-w-xl text-xl font-semibold leading-snug text-[var(--pf-accent)] sm:text-2xl">Cybersecurity &amp; Digital Account Recovery Specialist</p>
          <p className="portfolio-copy mt-6">I help individuals and small organisations recover compromised digital accounts, strengthen account security, and reduce repeat compromise through authorised, platform-compliant recovery and hardening work.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/work" className="portfolio-button portfolio-primary">View Case Studies</Link>
            <Link href="/consultation" className="portfolio-button">Request a Consultation</Link>
          </div>
          <p className="mt-6 text-sm text-[var(--pf-muted)]">Authorisation first. Evidence before action. No guaranteed outcomes.</p>
        </div>
        <figure className="w-full max-w-[340px] justify-self-start overflow-hidden rounded-2xl border border-[var(--pf-border)] bg-[var(--pf-surface)] lg:justify-self-end">
          <Image src={profile.avatar} alt="Portrait of Riyad Sarkar" width={640} height={640} sizes="(max-width: 768px) 85vw, 340px" priority className="aspect-square w-full object-cover" />
          <figcaption className="flex flex-wrap justify-between gap-2 border-t border-[var(--pf-border)] px-5 py-4 text-sm"><span className="font-semibold">Riyad Sarkar</span><span className="text-[var(--pf-muted)]">Bangladesh</span></figcaption>
        </figure>
      </div>
    </section>
  );
}
