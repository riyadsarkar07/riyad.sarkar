"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  Download,
  Facebook,
  Github,
  Globe,
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { profile, socials } from "@/data/content";
import { useI18n } from "@/lib/i18n";

const socialIcons: Record<string, typeof Globe> = {
  whatsapp: Phone,
  messenger: MessageCircle,
  email: Mail,
  github: Github,
  linkedin: Linkedin,
  facebook: Facebook,
  instagram: Instagram,
  telegram: Globe,
};

export function Hero() {
  const { t } = useI18n();

  return (
    <section id="home" className="portfolio-hero portfolio-hero-editorial">
      <div className="portfolio-wrap portfolio-hero-grid">
        <div className="portfolio-hero-copy">
          <p className="portfolio-eyebrow portfolio-hero-eyebrow">
            <span className="portfolio-status-dot" />
            Independent cybersecurity practice
            <span className="portfolio-eyebrow-separator">/</span>
            Bangladesh
          </p>

          <h1 className="portfolio-hero-title portfolio-name-single-line">
            <span>{profile.name}</span>
          </h1>

          <div className="portfolio-hero-role">
            <span>{t.hero.role1}</span>
            <span className="portfolio-hero-role-separator">·</span>
            <span className="portfolio-typing-word-static">Digital Account Protection</span>
          </div>

          <p className="portfolio-lead portfolio-hero-lead">{t.hero.tagline}</p>

          <div className="portfolio-hero-actions">
            <Link href="/work" className="portfolio-button portfolio-primary portfolio-hero-cta">
              Explore selected work <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
            <Link href="/consultation" className="portfolio-button portfolio-secondary portfolio-hero-cta">
              <ShieldCheck size={17} aria-hidden="true" />
              {t.common.bookConsultation}
            </Link>
            <a href={profile.cvUrl} target="_blank" rel="noopener noreferrer" className="portfolio-hero-cv">
              <Download size={15} aria-hidden="true" />
              {t.hero.downloadCv}
            </a>
          </div>

          <div className="portfolio-hero-social-row">
            <span className="portfolio-hero-social-label">Connect</span>
            {socials.map((social) => {
              const Icon = socialIcons[social.id] ?? Globe;
              return (
                <a
                  key={social.id}
                  href={social.href}
                  target={social.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="portfolio-social-orb"
                >
                  <Icon size={16} aria-hidden="true" />
                </a>
              );
            })}
          </div>

          <div className="portfolio-hero-principle">
            <span className="portfolio-hero-principle-icon"><ShieldCheck size={17} aria-hidden="true" /></span>
            <span>
              <strong>Evidence-led. Ownership-first.</strong>
              <small>Clear scope, responsible support and realistic expectations.</small>
            </span>
          </div>
        </div>

        <div className="portfolio-hero-visual">
          <div className="portfolio-portrait-shell">
            <div className="portfolio-portrait-index">
              <span>PROFILE</span>
              <span>RIYAD SARKAR · BD</span>
            </div>
            <div className="portfolio-portrait-image-wrap portfolio-portrait-static">
              <Image
                src={profile.avatar}
                alt="Professional portrait of Riyad Sarkar"
                fill
                priority
                quality={90}
                sizes="(max-width: 767px) 82vw, 420px"
                className="object-cover object-center"
              />
            </div>
            <div className="portfolio-portrait-footer">
              <div>
                <strong>{profile.name}</strong>
                <small>Cybersecurity practitioner</small>
              </div>
              <span className="portfolio-portrait-location">BANGLADESH</span>
            </div>
          </div>
          <div className="portfolio-portrait-caption">
            <span>01</span>
            <span>Independent practice · Digital security</span>
          </div>
        </div>
      </div>

      <div className="portfolio-wrap portfolio-hero-bottom">
        <span>01 — 05</span>
        <span>SECURITY · RECOVERY · RESILIENCE</span>
        <a href="#work" aria-label="Scroll to selected work"><ArrowDown size={16} /></a>
      </div>
    </section>
  );
}
