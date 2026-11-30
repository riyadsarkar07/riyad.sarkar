"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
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
import Link from "next/link";
import { profile, socials, typingWords } from "@/data/content";
import { useTyping } from "@/hooks/use-typing";
import { useI18n } from "@/lib/i18n";
import { useLenis } from "@/hooks/use-lenis";
import { Magnetic } from "@/components/effects/magnetic";
import { Profile3D } from "@/components/effects/profile-3d";
import { TextReveal, LineReveal } from "@/components/effects/text-reveal";
import { ParticleBackground } from "@/components/effects/particle-background";
import { MeshBackground } from "@/components/effects/mesh-background";
import { duration, easeOutExpo } from "@/lib/motion";
import type { LucideIcon } from "lucide-react";

const roleIcons: Record<string, LucideIcon> = {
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
  const { lenis } = useLenis();
  const { text: typed, isDeleting } = useTyping(typingWords);
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 42]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.92]);
  const fadeOpacity = useTransform(scrollYProgress, [0.45, 1], [0.08, 1]);
  const nameParts = t.hero.name.trim().split(/\s+/);
  const firstName = nameParts[0] ?? profile.name.split(" ")[0];
  const lastName = nameParts.slice(1).join(" ") || profile.name.split(" ").slice(1).join(" ");

  const scrollTo = (id: string) => {
    if (lenis) lenis.scrollTo("#" + id, { offset: -84, duration: 1.3 });
    else document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="portfolio-hero portfolio-hero-cinematic relative flex items-center overflow-hidden"
    >
      <div className="portfolio-hero-atmosphere pointer-events-none absolute inset-0" aria-hidden>
        <div className="hero-cinematic-bg absolute inset-0" />
        <MeshBackground />
        <ParticleBackground density={28} />
        <div className="portfolio-hero-vignette absolute inset-0" />
        <div className="portfolio-hero-scan absolute inset-x-0 top-0 h-px" />
      </div>

      <motion.div
        style={reduceMotion ? undefined : { y: contentY, opacity: contentOpacity }}
        className="portfolio-wrap portfolio-hero-grid relative z-10"
      >
        <div className="portfolio-hero-copy">
          <motion.div
            initial={{ opacity: 0, y: 18, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: duration.slow, ease: easeOutExpo }}
            className="portfolio-hero-eyebrow-wrap"
          >
            <span className="portfolio-eyebrow portfolio-hero-eyebrow">
              <span className="portfolio-status-dot" />
              Independent cybersecurity practice
              <span className="portfolio-eyebrow-separator">/</span>
              Bangladesh
            </span>
          </motion.div>

          <h1 className="portfolio-display portfolio-hero-title">
            <TextReveal text={firstName} delay={0.08} />
            <br />
            <TextReveal text={lastName} delay={0.2} gradientWords={lastName.split(" ")} />
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: duration.slow, delay: 0.38, ease: easeOutExpo }}
            className="portfolio-hero-role"
          >
            <span>{t.hero.role1}</span>
            <span className="portfolio-hero-role-separator">·</span>
            <span className="portfolio-typing-word" aria-live="polite">
              {typed || "\u00a0"}
              <span className="portfolio-typing-caret" aria-hidden />
            </span>
            <span className="sr-only">{isDeleting ? "Updating focus" : "Current focus"}</span>
          </motion.div>

          <p className="portfolio-lead portfolio-hero-lead">
            <LineReveal delay={0.48}>{t.hero.tagline}</LineReveal>
          </p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: duration.slow, delay: 0.58, ease: easeOutExpo }}
            className="portfolio-hero-actions"
          >
            <Magnetic strength={0.24}>
              <Link href="/work" className="portfolio-button portfolio-primary portfolio-hero-cta">
                Explore selected work <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </Magnetic>
            <Magnetic strength={0.2}>
              <Link href="/consultation" className="portfolio-button portfolio-secondary portfolio-hero-cta">
                <ShieldCheck size={17} aria-hidden="true" />
                {t.common.bookConsultation}
              </Link>
            </Magnetic>
            <Magnetic strength={0.16}>
              <a href={profile.cvUrl} target="_blank" rel="noopener noreferrer" className="portfolio-hero-cv">
                <Download size={15} aria-hidden="true" />
                {t.hero.downloadCv}
              </a>
            </Magnetic>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: duration.slow, delay: 0.72, ease: easeOutExpo }}
            className="portfolio-hero-social-row"
          >
            <span className="portfolio-hero-social-label">Connect</span>
            {socials.map((social, index) => {
              const Icon = roleIcons[social.id] ?? Globe;
              return (
                <Magnetic key={social.id} strength={0.3}>
                  <motion.a
                    href={social.href}
                    target={social.href.startsWith("mailto:") ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    initial={{ opacity: 0, scale: 0.7 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.76 + index * 0.035, type: "spring", stiffness: 300, damping: 20 }}
                    className="portfolio-social-orb"
                    whileHover={{ y: -4, scale: 1.06 }}
                    whileTap={{ scale: 0.94 }}
                  >
                    <Icon size={16} aria-hidden="true" />
                  </motion.a>
                </Magnetic>
              );
            })}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: duration.slow, delay: 0.9, ease: easeOutExpo }}
            className="portfolio-hero-principle"
          >
            <span className="portfolio-hero-principle-icon"><ShieldCheck size={17} aria-hidden="true" /></span>
            <span>
              <strong>Evidence-led. Ownership-first.</strong>
              <small>Clear scope, responsible support and realistic expectations.</small>
            </span>
          </motion.div>
        </div>

        <div className="portfolio-hero-visual" aria-label="Portrait of Riyad Sarkar">
          <motion.div className="portfolio-hero-orbit portfolio-orbit-one" aria-hidden />
          <motion.div className="portfolio-hero-orbit portfolio-orbit-two" aria-hidden />
          <div className="portfolio-hero-crosshair portfolio-crosshair-one" aria-hidden />
          <div className="portfolio-hero-crosshair portfolio-crosshair-two" aria-hidden />

          <motion.div
            className="portfolio-portrait-shell"
            initial={{ opacity: 0, scale: 0.9, y: 24, filter: "blur(10px)" }}
            animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: duration.cinematic, delay: 0.22, ease: easeOutExpo }}
          >
            <div className="portfolio-portrait-index">
              <span>PROFILE / 001</span>
              <span>RS — BD</span>
            </div>
            <div className="portfolio-portrait-image-wrap">
              <Profile3D />
              <div className="portfolio-portrait-image-shade" aria-hidden />
              <div className="portfolio-portrait-scanline" aria-hidden />
            </div>
            <div className="portfolio-portrait-footer">
              <div>
                <strong>{profile.name}</strong>
                <small>Cybersecurity · Digital account security</small>
              </div>
              <span className="portfolio-portrait-live"><i /> Independent</span>
            </div>
          </motion.div>

          <motion.div
            className="portfolio-floating-note portfolio-note-top"
            animate={reduceMotion ? undefined : { y: [0, -8, 0] }}
            transition={{ duration: 6.2, repeat: Infinity, ease: "easeInOut" }}
          >
            <span className="portfolio-floating-icon"><ShieldCheck size={17} aria-hidden /></span>
            <span><small>Approach</small><strong>Security by design</strong></span>
          </motion.div>
          <motion.div
            className="portfolio-floating-note portfolio-note-bottom"
            animate={reduceMotion ? undefined : { y: [0, 7, 0] }}
            transition={{ duration: 7.4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          >
            <span className="portfolio-floating-icon portfolio-floating-icon-alt"><Globe size={17} aria-hidden /></span>
            <span><small>Focus</small><strong>Digital resilience</strong></span>
          </motion.div>
          <div className="portfolio-hero-coordinate" aria-hidden>
            <span>22°21&apos;N</span><span>91°49&apos;E</span>
          </div>
        </div>
      </motion.div>

      <motion.div
        style={reduceMotion ? undefined : { opacity: fadeOpacity }}
        className="portfolio-hero-fade pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-36 sm:h-48"
        aria-hidden
      />
      <motion.button
        type="button"
        onClick={() => scrollTo("work")}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.15, duration: 0.6 }}
        className="portfolio-scroll-cue absolute bottom-7 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex"
        aria-label={t.hero.scroll}
      >
        <span>{t.hero.scroll}</span>
        <motion.span
          animate={reduceMotion ? undefined : { y: [0, 7, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown size={16} aria-hidden="true" />
        </motion.span>
      </motion.button>
    </section>
  );
}
