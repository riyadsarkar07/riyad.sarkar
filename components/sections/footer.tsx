"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { profile, socials } from "@/data/content";
import { Reveal } from "@/components/effects/reveal";

const footerSocials = socials.filter((item) =>
  ["github", "linkedin", "instagram", "facebook", "whatsapp", "email"].includes(item.id)
);

export function Footer() {
  return (
    <footer className="portfolio portfolio-footer">
      <div className="portfolio-wrap">
        <Reveal>
          <div className="portfolio-footer-main">
            <div>
              <p className="portfolio-kicker">Have a security question?</p>
              <h2>Let's make your digital presence more resilient.</h2>
            </div>
            <motion.div whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }}>
              <Link href="/#contact" className="portfolio-button portfolio-primary">
                Start a conversation <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </motion.div>
          </div>
        </Reveal>
        <div className="portfolio-footer-bottom">
          <div className="portfolio-footer-identity">
            <strong>{profile.name}</strong>
            <small>Independent cybersecurity practitioner · Bangladesh</small>
            <small>© 2026 Riyad Sarkar. All rights reserved.</small>
          </div>
          <nav className="portfolio-footer-links" aria-label="Footer navigation">
            <Link href="/work">Work</Link>
            <Link href="/blog">Writing</Link>
            <Link href="/login">Client portal</Link>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
          </nav>
          <nav className="portfolio-socials" aria-label="Social links">
            {footerSocials.map((item) => (
              <motion.a
                key={item.id}
                href={item.href}
                target={item.href.startsWith("https://") ? "_blank" : undefined}
                rel={item.href.startsWith("https://") ? "noreferrer" : undefined}
                whileHover={{ y: -3, color: "var(--pf-accent)" }}
              >
                {item.label}
              </motion.a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
