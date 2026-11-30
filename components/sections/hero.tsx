import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { profile } from "@/data/content";

export function Hero() {
  return (
    <section id="home" className="portfolio-hero">
      <div className="portfolio-wrap portfolio-hero-grid">
        <div className="portfolio-hero-copy">
          <p className="portfolio-eyebrow">
            <span className="portfolio-status-dot" />
            Independent cybersecurity practice
            <span className="portfolio-eyebrow-separator">/</span>
            Bangladesh
          </p>
          <h1 className="portfolio-display">
            Digital security,
            <br />
            <span>with a human focus.</span>
          </h1>
          <p className="portfolio-role">
            {profile.name} <span>· Cybersecurity &amp; Digital Account Recovery</span>
          </p>
          <p className="portfolio-lead">
            I support individuals and small organisations with authorised account recovery,
            incident triage and practical security hardening — with clear communication,
            realistic expectations and respect for account ownership.
          </p>
          <div className="portfolio-hero-actions">
            <Link href="/work" className="portfolio-button portfolio-primary">
              View Case Studies <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
            <Link href="/#contact" className="portfolio-button portfolio-secondary">
              Start a conversation <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <p className="portfolio-hero-note">
            <ShieldCheck size={16} aria-hidden="true" />
            Authorisation first. Evidence before action. No guaranteed outcomes.
          </p>
        </div>

        <div className="portfolio-hero-visual" aria-label="Riyad Sarkar profile">
          <div className="portfolio-visual-grid" aria-hidden="true" />
          <div className="portfolio-orbit portfolio-orbit-one" aria-hidden="true" />
          <div className="portfolio-orbit portfolio-orbit-two" aria-hidden="true" />
          <figure className="portfolio-portrait-card">
            <div className="portfolio-portrait-topline">
              <span>PROFILE / 001</span>
              <span>BD · 2026</span>
            </div>
            <Image
              src={profile.avatar}
              alt="Portrait of Riyad Sarkar"
              width={640}
              height={760}
              sizes="(max-width: 767px) 78vw, 340px"
              priority
              className="portfolio-portrait-image"
            />
            <figcaption className="portfolio-portrait-caption">
              <div>
                <strong>{profile.name}</strong>
                <small>Cybersecurity · Digital recovery</small>
              </div>
              <span className="portfolio-portrait-tag">Independent</span>
            </figcaption>
          </figure>
          <div className="portfolio-floating-note portfolio-note-top">
            <ShieldCheck aria-hidden="true" />
            <div>
              <small>Working principle</small>
              <strong>Authorisation first</strong>
            </div>
          </div>
          <div className="portfolio-floating-note portfolio-note-bottom">
            <div>
              <small>Practice focus</small>
              <strong>Account security &amp; recovery</strong>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
