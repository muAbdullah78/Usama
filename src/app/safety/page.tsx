import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, Check } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { CTABanner } from "@/components/CTABanner";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { DynamicIcon } from "@/components/ui/DynamicIcon";

export const metadata: Metadata = {
  title: "Safety Standards — Verified Drivers & Tracked Vehicles",
  description:
    "How UTS keeps passengers safe: background-verified drivers, regular vehicle inspection, GPS route monitoring, seat belts, first-aid kits and 24/7 emergency support across Islamabad and Rawalpindi.",
};

const MEASURES = [
  {
    icon: "wrench",
    title: "Regular vehicle inspection",
    body: "All vehicles undergo regular inspections and maintenance to ensure peak performance and road safety.",
  },
  {
    icon: "gauge",
    title: "Preventive maintenance",
    body: "Timely servicing and preventive maintenance reduce the risk of breakdowns and ensure a smooth journey.",
  },
  {
    icon: "user-check",
    title: "Experienced drivers",
    body: "Our drivers are well-trained, experienced and follow all traffic rules and safety standards.",
  },
  {
    icon: "badge",
    title: "Driver verification",
    body: "All drivers are background verified, licensed, and their records are regularly monitored.",
  },
  {
    icon: "map-pin",
    title: "Route monitoring",
    body: "Routes are planned carefully and monitored regularly for safety, efficiency and on-time performance.",
  },
  {
    icon: "headset",
    title: "24/7 emergency support",
    body: "Round-the-clock support and emergency assistance are available for passengers and staff on every route.",
  },
  {
    icon: "sparkles",
    title: "Clean & sanitized vehicles",
    body: "We maintain high standards of hygiene with regular cleaning and sanitization of all vehicles.",
  },
  {
    icon: "shield-check",
    title: "Seat safety standards",
    body: "All vehicles are equipped with comfortable seating and seat belts to ensure passenger safety.",
  },
];

const COMMITMENTS = [
  "Strict safety policies",
  "Regular driver training",
  "Compliance with traffic laws",
  "Speed monitoring",
  "Vehicle tracking & monitoring",
];

export default function SafetyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Safety"
        title="Your safety is our responsibility."
        subtitle="Most of the people we carry are somebody's child, somebody's employee, somebody's family. We treat that seriously — here is exactly what we do about it."
        breadcrumbs={[
          { href: "/", label: "Home" },
          { href: "/safety", label: "Safety" },
        ]}
      />

      {/* ---- Measures ---------------------------------------------------- */}
      <section className="section">
        <div className="container-page">
          <SectionHeading
            eyebrow="Our safety measures"
            title="Eight things we do on every route"
          />

          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {MEASURES.map((m, i) => (
              <Reveal key={m.title} delay={i * 0.04} as="li" className="h-full">
                <div className="card h-full p-6">
                  <span className="icon-tile">
                    <DynamicIcon name={m.icon} className="h-6 w-6" />
                  </span>
                  <h3 className="mt-4 text-heading-3 text-navy-900">
                    {m.title}
                  </h3>
                  <p className="mt-2 text-body-sm text-grey-600">{m.body}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ---- Commitment -------------------------------------------------- */}
      <section className="section band-navy-soft">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-center">
            <div>
              <span className="eyebrow">
                <ShieldCheck className="h-4 w-4" aria-hidden />
                We never compromise
              </span>
              <h2 className="mt-4 text-heading-1 text-navy-900">
                Our safety commitment
              </h2>
              <p className="mt-4 text-body text-grey-600">
                UTS is committed to providing a safe environment for all
                passengers through continuous training, strict policies and
                modern safety practices.
              </p>
            </div>

            <ul className="grid gap-3 sm:grid-cols-2">
              {COMMITMENTS.map((c) => (
                <li
                  key={c}
                  className="flex items-start gap-3 rounded-xl border border-grey-200 bg-white px-4 py-3.5"
                >
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold-100">
                    <Check className="h-3 w-3 text-gold-800" aria-hidden />
                  </span>
                  <span className="text-body-sm font-semibold text-navy-800">
                    {c}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ---- Pull quote --------------------------------------------------- */}
      <section className="section">
        <div className="container-page">
          <blockquote className="mx-auto max-w-3xl text-center">
            <p className="text-heading-1 text-navy-900">
              &ldquo;Safe journeys build trust. We drive with care, so you can
              travel with peace of mind.&rdquo;
            </p>
            <div className="mx-auto mt-6 flex justify-center">
              <span className="rule-gold" />
            </div>
          </blockquote>

          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Link href="/fleet" className="btn-outline">
              See our fleet
            </Link>
            <Link href="/pick-and-drop" className="btn-outline">
              Pick &amp; drop services
            </Link>
          </div>
        </div>
      </section>

      <CTABanner
        title="Questions about how we keep people safe?"
        subtitle="Parents and HR teams are welcome to ask us anything about drivers, routes or vehicle checks."
        whatsappMessage="Assalam-o-Alaikum UTS! I have a question about your safety standards."
      />
    </>
  );
}
