import type { Metadata } from "next";
import Link from "next/link";
import {
  Phone,
  Mail,
  Instagram,
  MapPin,
  UserRound,
} from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { WhatsAppIcon } from "@/components/icons";
import { site, waLink, telLink, mailLink } from "@/data/site";

const description =
  "Contact Usama Transport Solution in Islamabad & Rawalpindi. Call or WhatsApp Usama Khan (CEO) for bookings and rentals, or Akash Ahmad (GM) for institutional transport contracts. Available 24/7.";

export const metadata: Metadata = {
  title: "Contact — Call, WhatsApp & Fee Payment",
  description,
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact UTS — call, WhatsApp & fee payment",
    description,
    url: "/contact",
  },
  twitter: { title: "Contact UTS", description },
};

export default function ContactPage() {
  const channels = [
    {
      icon: WhatsAppIcon,
      title: "WhatsApp",
      value: "Chat with us",
      href: waLink("Assalam-o-Alaikum UTS! I'd like some information."),
      accent: true,
    },
    {
      icon: Phone,
      title: "Call us",
      value: site.contact.phoneDisplay,
      href: telLink,
    },
    {
      icon: Mail,
      title: "Email",
      value: site.contact.email,
      href: mailLink,
    },
    {
      icon: Instagram,
      title: "Instagram",
      value: site.social.instagramHandle,
      href: site.social.instagram,
    },
  ];

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="We're one message away"
        subtitle="Questions about routes, trips, rentals or your fee? Reach out any way you like — WhatsApp is usually the fastest."
      />

      {/* Channels */}
      <section className="section">
        <div className="container-page">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {channels.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.07}>
                <a
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group flex h-full flex-col items-start gap-4 rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1 ${
                    c.accent
                      ? "border-transparent bg-[#0a8043] text-white shadow-soft"
                      : "border-navy-100 bg-white text-navy-900 shadow-card hover:border-navy-200"
                  }`}
                >
                  <div
                    className={`grid h-12 w-12 place-items-center rounded-xl ${
                      c.accent ? "bg-white/20 text-white" : "bg-navy-50 text-navy-800"
                    }`}
                  >
                    <c.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <p
                      className={`text-xs font-semibold uppercase tracking-wider ${
                        c.accent ? "text-white/90" : "text-navy-400"
                      }`}
                    >
                      {c.title}
                    </p>
                    <p className="mt-1 break-words font-semibold">{c.value}</p>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>

          {/* GM + coverage */}
          <div className="mt-6 grid gap-5 lg:grid-cols-2">
            <Reveal>
              <div className="flex items-start gap-4 rounded-2xl border border-navy-100 bg-white p-6 shadow-card">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-navy-950 text-gold-400">
                  <UserRound className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-navy-400">
                    For fee & portal queries
                  </p>
                  <p className="mt-1 font-bold text-navy-900">
                    {site.contact.generalManager.name}
                  </p>
                  <p className="text-sm text-navy-500">
                    {site.contact.generalManager.role}
                  </p>
                  <a
                    href={`tel:${site.contact.generalManager.phoneRaw}`}
                    className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-navy-900 hover:text-navy-700"
                  >
                    <Phone className="h-4 w-4" />
                    {site.contact.generalManager.phoneDisplay}
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="flex items-start gap-4 rounded-2xl border border-navy-100 bg-white p-6 shadow-card">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-navy-50 text-navy-800">
                  <MapPin className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-navy-400">
                    Where we operate
                  </p>
                  <p className="mt-1 font-bold text-navy-900">
                    Islamabad &amp; Rawalpindi
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-navy-600">
                    Full pick &amp; drop coverage across the twin cities, plus
                    Wah Cantt and Taxila — see the{" "}
                    <Link
                      href="/routes"
                      className="font-semibold text-navy-900 underline"
                    >
                      routes page
                    </Link>
                    .
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Existing students — fee payment lives on the CUST page */}
      <section className="section band-navy-soft pt-0">
        <div className="container-page">
          <div className="card flex flex-col items-start gap-6 p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <span className="eyebrow">Already riding with us?</span>
              <h2 className="heading-2 mt-4 text-navy-900">
                Student fee payment &amp; ride passes
              </h2>
              <p className="mt-4 text-body text-grey-600">
                If you&rsquo;re a CUST student, your transport fee details, bank
                account information and the student portal all live on the CUST
                transport page — along with the full route network.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <Link href="/pick-and-drop/cust" className="btn-navy">
                CUST transport
              </Link>
              <a
                href={site.portal.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
              >
                Student Portal
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
