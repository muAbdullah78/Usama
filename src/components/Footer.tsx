import Link from "next/link";
import { Mail, Phone, MapPin, Instagram, LogIn } from "lucide-react";
import { LogoMark } from "./Logo";
import {
  navLinks,
  site,
  telLink,
  mailLink,
  waLink,
} from "@/data/site";
import { WhatsAppIcon } from "./icons";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden bg-navy-950 text-navy-100">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.15]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
        aria-hidden
      />
      <div className="container-page relative py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5">
              <LogoMark className="h-11 w-11" />
              <div className="leading-none">
                <p className="font-display text-lg font-extrabold text-white">
                  UTS
                </p>
                <p className="text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-navy-300">
                  Usama Transport
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-navy-300">
              {site.descriptionShort}
            </p>
            <a
              href={site.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-white/10"
            >
              <Instagram className="h-4 w-4" />
              {site.social.instagramHandle}
            </a>
          </div>

          {/* Explore */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gold-400">
              Explore
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-navy-200 transition-colors hover:text-white"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gold-400">
              Get in touch
            </h3>
            <ul className="mt-5 space-y-3.5 text-sm">
              <li>
                <a
                  href={telLink}
                  className="flex items-center gap-3 text-navy-200 hover:text-white"
                >
                  <Phone className="h-4 w-4 shrink-0 text-gold-400" />
                  {site.contact.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={waLink("Hi UTS, I'd like some information.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-navy-200 hover:text-white"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0 text-gold-400" />
                  WhatsApp us
                </a>
              </li>
              <li>
                <a
                  href={mailLink}
                  className="flex items-start gap-3 break-all text-navy-200 hover:text-white"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                  {site.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-3 text-navy-200">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                {site.contact.city}, {site.contact.country}
              </li>
            </ul>
          </div>

          {/* Students */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gold-400">
              Current students
            </h3>
            <p className="mt-5 text-sm leading-relaxed text-navy-300">
              Submit your fee screenshot and get your ride QR on the portal.
            </p>
            <a
              href={site.portal.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold mt-4 w-full"
            >
              <LogIn className="h-4 w-4" />
              Student Portal
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-navy-300 sm:flex-row">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <p className="text-navy-300">
            Serving CUST &amp; the twin cities — Islamabad · Rawalpindi · Wah · Taxila
          </p>
        </div>
      </div>
    </footer>
  );
}
