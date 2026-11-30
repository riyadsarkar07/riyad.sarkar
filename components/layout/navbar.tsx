"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { LanguageToggle } from "@/components/layout/language-toggle";

const links = [
  { href: "/#work", label: "Work" },
  { href: "/#services", label: "Services" },
  { href: "/#about", label: "About" },
  { href: "/blog", label: "Writing" },
  { href: "/login", label: "Client portal", portal: true },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="portfolio portfolio-header">
      <nav aria-label="Primary navigation" className="portfolio-wrap portfolio-nav-shell">
        <Link href="/" className="portfolio-brand" aria-label="Riyad Sarkar home">
          <span className="portfolio-brand-mark">RS</span>
          <span className="portfolio-brand-copy">
            <strong>Riyad Sarkar</strong>
            <small>Cybersecurity practice</small>
          </span>
        </Link>

        <ul className="portfolio-nav-list">
          {links.map((link) => {
            const active = pathname === link.href || (link.href === "/blog" && pathname.startsWith("/blog"));
            return (
              <li key={link.href}>
                <Link
                  className={"portfolio-nav-link" + (link.portal ? " portfolio-nav-portal" : "")}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="portfolio-controls">
          <div className="portfolio-language-control"><LanguageToggle className="!h-10 !w-10" /></div>
          <ThemeToggle className="!h-10 !w-10" />
          <Link href="/#contact" className="portfolio-button portfolio-primary portfolio-nav-cta">
            Let's talk <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
          <button
            type="button"
            className="portfolio-button portfolio-menu-button"
            aria-expanded={open}
            aria-controls="portfolio-mobile-nav"
            aria-label={open ? "Close navigation" : "Open navigation"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        {open && (
          <ul id="portfolio-mobile-nav" className="portfolio-mobile-nav">
            {links.map((link) => (
              <li key={link.href}>
                <Link className="portfolio-nav-link" href={link.href} onClick={() => setOpen(false)}>
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="portfolio-mobile-cta">
              <Link href="/#contact" className="portfolio-button portfolio-primary" onClick={() => setOpen(false)}>
                Let's talk <ArrowUpRight size={15} />
              </Link>
            </li>
          </ul>
        )}
      </nav>
    </header>
  );
}
