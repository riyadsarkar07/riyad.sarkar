import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { profile, socials } from "@/data/content";

const footerSocials = socials.filter((item) =>
  ["github", "linkedin", "instagram", "facebook", "whatsapp", "email"].includes(item.id)
);

export function Footer() {
  return (
    <footer className="portfolio portfolio-footer">
      <div className="portfolio-wrap">
        <div className="portfolio-footer-main">
          <div>
            <p className="portfolio-kicker">Have a security question?</p>
            <h2>Let&apos;s make your digital presence more resilient.</h2>
          </div>
          <Link href="/#contact" className="portfolio-button portfolio-primary">
            Start a conversation <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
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
              <a
                key={item.id}
                href={item.href}
                target={item.href.startsWith("https://") ? "_blank" : undefined}
                rel={item.href.startsWith("https://") ? "noreferrer" : undefined}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
