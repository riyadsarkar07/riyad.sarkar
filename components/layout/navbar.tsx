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

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const navLinks = links.map((link) => (
    <li key={link.href}>
      <Link
        className={"portfolio-nav-link" + (link.portal ? " portfolio-nav-portal" : "")}
        href={link.href}
        aria-current={pathname === link.href ? "page" : undefined}
        onClick={() => setOpen(false)}
      >
        {link.label}
      </Link>
    </li>
  ));

  return (
    <header className="portfolio portfolio-header">
      <nav aria-label="Primary navigation" className="portfolio-wrap flex flex-wrap items-center justify-between gap-3">
        <Link href="/" className="portfolio-brand" aria-label="Riyad Sarkar home">
          <span className="portfolio-brand-mark" aria-hidden="true">RS</span>
          <span className="portfolio-brand-copy">
            <strong>Riyad Sarkar</strong>
            <small>Cybersecurity practice</small>
          </span>
        </Link>

        <ul className="portfolio-nav-list hidden lg:flex">{navLinks}</ul>

        <div className="portfolio-controls">
          <div className="hidden sm:block">
            <LanguageToggle className="!h-10 !w-10" />
          </div>
          <ThemeToggle className="!h-10 !w-10" />
          <Link href="/#contact" className="portfolio-button portfolio-primary hidden sm:inline-flex">
            Let&apos;s talk <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
          <button
            type="button"
            className="portfolio-button portfolio-menu-button !px-3 lg:hidden"
            aria-expanded={open}
            aria-controls="portfolio-mobile-nav"
            aria-label={open ? "Close navigation" : "Open navigation"}
            onClick={() => setOpen((value) => !value)}
            onKeyDown={(event) => {
              if (event.key === "Escape") setOpen(false);
            }}
          >
            {open ? <><X size={17} aria-hidden="true" /> Close</> : <><Menu size={17} aria-hidden="true" /> Menu</>}
          </button>
        </div>

        <ul
          id="portfolio-mobile-nav"
          hidden={!open}
          className="portfolio-mobile-nav lg:!hidden"
        >
          {navLinks}
          <li className="px-2 pt-2 sm:hidden">
            <LanguageToggle className="!h-10 !w-10" />
          </li>
          <li className="px-2 pt-2 sm:hidden">
            <Link href="/#contact" className="portfolio-button portfolio-primary w-full" onClick={() => setOpen(false)}>
              Let&apos;s talk <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
