"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, LogIn, Phone } from "lucide-react";
import { Logo } from "./Logo";
import { navLinks, site, telLink } from "@/data/site";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-navy-100 bg-white/90 backdrop-blur-md shadow-[0_2px_20px_-12px_rgba(11,26,63,0.3)]"
          : "bg-white/70 backdrop-blur-sm"
      }`}
    >
      <nav className="container-page flex h-16 items-center justify-between sm:h-[72px]">
        <Logo />

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    active
                      ? "bg-navy-50 text-navy-900"
                      : "text-navy-600 hover:bg-navy-50 hover:text-navy-900"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Desktop CTAs */}
        <div className="hidden items-center gap-2 lg:flex">
          <a
            href={telLink}
            aria-label={`Call UTS at ${site.contact.phoneDisplay}`}
            className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium text-navy-700 hover:text-navy-900"
          >
            <Phone className="h-4 w-4" />
            <span className="hidden xl:inline">{site.contact.phoneDisplay}</span>
          </a>
          <a
            href={site.portal.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold"
          >
            <LogIn className="h-4 w-4" />
            Student Portal
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-navy-100 text-navy-900 lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden">
          <div className="container-page space-y-1 border-t border-navy-100 bg-white pb-6 pt-3">
            {navLinks.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`block rounded-xl px-4 py-3 text-base font-medium ${
                    active
                      ? "bg-navy-50 text-navy-900"
                      : "text-navy-700 hover:bg-navy-50"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <div className="grid grid-cols-1 gap-2 pt-3">
              <a
                href={site.portal.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="btn-gold w-full"
              >
                <LogIn className="h-4 w-4" />
                Student Portal Login
              </a>
              <a href={telLink} className="btn-outline w-full">
                <Phone className="h-4 w-4" />
                {site.contact.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
