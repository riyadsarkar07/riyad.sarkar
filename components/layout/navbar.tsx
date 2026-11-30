"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { LanguageToggle } from "@/components/layout/language-toggle";

const links = [
  {href:"/work",label:"Work"}, {href:"/#services",label:"Services"},
  {href:"/#about",label:"About"}, {href:"/blog",label:"Writing"},
  {href:"/#contact",label:"Contact"}, {href:"/login",label:"Client Portal"},
];

export function Navbar() {
  const [open,setOpen] = useState(false);
  const pathname = usePathname();
  useEffect(() => { setOpen(false); }, [pathname]);
  return (
    <header className="portfolio portfolio-header">
      <nav aria-label="Primary navigation" className="portfolio-wrap flex min-h-[68px] flex-wrap items-center justify-between gap-2">
        <Link href="/" className="flex min-h-11 items-center gap-2 font-display text-base font-bold"><span className="rounded border border-[var(--pf-border)] px-2 py-1 text-[var(--pf-accent)]" aria-hidden="true">RS</span><span>Riyad Sarkar</span></Link>
        <ul className="hidden items-center gap-1 lg:flex">{links.map(link => <li key={link.href}><Link className="portfolio-nav-link" href={link.href} aria-current={pathname===link.href?"page":undefined}>{link.label}</Link></li>)}</ul>
        <div className="flex items-center gap-1">
          <ThemeToggle className="!h-11 !w-11" />
          <div className="hidden sm:block"><LanguageToggle className="!h-11 !w-11" /></div>
          <button type="button" className="portfolio-button !px-3 lg:hidden" aria-expanded={open} aria-controls="portfolio-mobile-nav" onClick={()=>setOpen(!open)} onKeyDown={e=>{if(e.key==="Escape")setOpen(false);}}>{open?"Close":"Menu"}</button>
        </div>
        <ul id="portfolio-mobile-nav" hidden={!open} className="w-full border-t border-[var(--pf-border)] pb-3 lg:!hidden" onKeyDown={e=>{if(e.key==="Escape"){setOpen(false);document.querySelector<HTMLButtonElement>('[aria-controls="portfolio-mobile-nav"]')?.focus();}}}>
          {links.map(link=><li key={link.href}><Link className="portfolio-nav-link" href={link.href} onClick={()=>setOpen(false)}>{link.label}</Link></li>)}
        </ul>
      </nav>
    </header>
  );
}
