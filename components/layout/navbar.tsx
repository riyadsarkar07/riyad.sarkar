"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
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

  const renderLinks = (mobile = false) =>
    links.map((link, index) => {
      const active = pathname === link.href || (link.href === "/blog" && pathname.startsWith("/blog"));
      return (
        <motion.li
          key={link.href}
          initial={mobile ? { opacity: 0, y: 8 } : { opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, delay: mobile ? index * 0.045 : index * 0.055 }}
          whileHover={{ y: -2 }}
        >
          <Link
            className={"portfolio-nav-link" + (link.portal ? " portfolio-nav-portal" : "")}
            href={link.href}
            aria-current={active ? "page" : undefined}
            onClick={() => setOpen(false)}
          >
            <span>{link.label}</span>
            {active ? <motion.span layoutId={mobile ? undefined : "portfolio-nav-active"} className="portfolio-nav-indicator" /> : null}
          </Link>
        </motion.li>
      );
    });

  return (
    <motion.header
      initial={{ y: -22, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="portfolio portfolio-header"
    >
      <nav aria-label="Primary navigation" className="portfolio-wrap portfolio-nav-shell">
        <Link href="/" className="portfolio-brand" aria-label="Riyad Sarkar home">
          <motion.span className="portfolio-brand-mark" aria-hidden="true" whileHover={{ rotate: -8, scale: 1.06 }}>
            RS
          </motion.span>
          <span className="portfolio-brand-copy">
            <strong>Riyad Sarkar</strong>
            <small>Cybersecurity practice</small>
          </span>
        </Link>

        <ul className="portfolio-nav-list hidden lg:flex">{renderLinks()}</ul>

        <div className="portfolio-controls">
          <div className="hidden sm:block">
            <LanguageToggle className="!h-10 !w-10" />
          </div>
          <ThemeToggle className="!h-10 !w-10" />
          <Link href="/#contact" className="portfolio-button portfolio-primary portfolio-nav-cta hidden sm:inline-flex">
            Let's talk <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
          <motion.button
            type="button"
            className="portfolio-button portfolio-menu-button !px-3 lg:hidden"
            aria-expanded={open}
            aria-controls="portfolio-mobile-nav"
            aria-label={open ? "Close navigation" : "Open navigation"}
            onClick={() => setOpen((value) => !value)}
            onKeyDown={(event) => {
              if (event.key === "Escape") setOpen(false);
            }}
            whileTap={{ scale: 0.94 }}
          >
            <AnimatePresence mode="wait" initial={false}>
              {open ? (
                <motion.span key="close" className="inline-flex items-center gap-2" initial={{ opacity: 0, rotate: -25 }} animate={{ opacity: 1, rotate: 0 }} exit={{ opacity: 0, rotate: 25 }}>
                  <X size={17} aria-hidden="true" /> Close
                </motion.span>
              ) : (
                <motion.span key="menu" className="inline-flex items-center gap-2" initial={{ opacity: 0, rotate: 25 }} animate={{ opacity: 1, rotate: 0 }} exit={{ opacity: 0, rotate: -25 }}>
                  <Menu size={17} aria-hidden="true" /> Menu
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>

        <AnimatePresence initial={false}>
          {open ? (
            <motion.ul
              id="portfolio-mobile-nav"
              className="portfolio-mobile-nav lg:!hidden"
              initial={{ opacity: 0, height: 0, y: -8 }}
              animate={{ opacity: 1, height: "auto", y: 0 }}
              exit={{ opacity: 0, height: 0, y: -8 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              {renderLinks(true)}
              <li className="px-2 pt-2 sm:hidden">
                <LanguageToggle className="!h-10 !w-10" />
              </li>
              <li className="px-2 pt-2 sm:hidden">
                <Link href="/#contact" className="portfolio-button portfolio-primary w-full" onClick={() => setOpen(false)}>
                  Let's talk <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
              </li>
            </motion.ul>
          ) : null}
        </AnimatePresence>
      </nav>
    </motion.header>
  );
}
