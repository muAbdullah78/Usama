import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BadgeCheck, MapPin, Check, Building2 } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { CTABanner } from "@/components/CTABanner";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { WhatsAppIcon } from "@/components/icons";
import {
  publishedInstitutions,
  flagshipInstitution,
  displayName,
} from "@/data/institutions";
import { site, waLink } from "@/data/site";
import { totalStops } from "@/data/routes";

export const metadata: Metadata = {
  title: "Student & Staff Pick and Drop in Islamabad & Rawalpindi",
  description:
    "Daily pick & drop transport for universities, academies, offices and call centres across Islamabad and Rawalpindi. Official transport partner of CUST. Air-conditioned vehicles, verified drivers, routes built around your timings.",
};

const HOW_IT_WORKS = [
  {
    step: "1",
    title: "Tell us your area",
    body: "Send us your pick-up area and your institution or office on WhatsApp.",
  },
  {
    step: "2",
    title: "We match your route",
    body: "We find the nearest existing route and stop — or plan a new one if there's demand.",
  },
  {
    step: "3",
    title: "Confirm your fare",
    body: "We confirm the monthly fare for your route and the pick-up time.",
  },
  {
    step: "4",
    title: "Start riding",
    body: "You're on the route from the next working day, with your driver's number saved.",
  },
];

export default function PickAndDropPage() {
  const flagship = flagshipInstitution;
  const others = publishedInstitutions.filter((i) => i.slug !== flagship?.slug);

  const studentMessage =
    "Assalam-o-Alaikum UTS! I'd like to join a pick & drop route. My area is: ";
  const orgMessage =
    "Assalam-o-Alaikum UTS! We're an organisation interested in staff transport. Please share a proposal.";

  return (
    <>
      <PageHeader
        eyebrow="Pick & Drop"
        title="Daily pick & drop for universities, offices and academies."
        subtitle="This is what we do most. Every working day we carry thousands of students and staff across Islamabad and Rawalpindi — on routes planned around your timings, in air-conditioned vehicles, with drivers who know every stop."
        breadcrumbs={[
          { href: "/", label: "Home" },
          { href: "/pick-and-drop", label: "Pick & Drop" },
        ]}
      >
        <div className="flex flex-wrap gap-3">
          <a
            href={waLink(studentMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp"
          >
            <WhatsAppIcon className="h-5 w-5" />
            Find my route
          </a>
          <Link href="/routes" className="btn-outline">
            Browse all stops
          </Link>
        </div>
      </PageHeader>

      {/* ---- Flagship: CUST -------------------------------------------- */}
      {flagship && (
        <section className="section">
          <div className="container-page">
            <SectionHeading
              eyebrow="Our largest account"
              title="Official transport partner of CUST"
              intro="Usama Transport Solution began at CUST, and it remains our biggest operation — the widest route network of any transport provider on campus."
            />

            <Reveal>
              <div className="mt-10 overflow-hidden rounded-panel border border-grey-200 bg-white shadow-card">
                <div className="grid lg:grid-cols-2">
                  <PhotoFrame
                    src={flagship.image}
                    alt={displayName(flagship)}
                    className="aspect-[16/10] w-full lg:aspect-auto lg:h-full lg:min-h-[22rem]"
                    rounded="rounded-none"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />

                  <div className="p-6 sm:p-8 lg:p-10">
                    {flagship.officialPartner && (
                      <span className="pill-gold">
                        <BadgeCheck className="h-4 w-4" aria-hidden />
                        Official Transport Partner
                      </span>
                    )}

                    <h3 className="mt-4 text-heading-1 text-navy-900">
                      {displayName(flagship)}
                    </h3>

                    <p className="mt-2 inline-flex items-start gap-1.5 text-body-sm text-grey-500">
                      <MapPin
                        className="mt-0.5 h-4 w-4 shrink-0 text-grey-450"
                        aria-hidden
                      />
                      {flagship.location}
                    </p>

                    <p className="mt-4 text-body text-grey-600">
                      {flagship.description}
                    </p>

                    <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                      {flagship.highlights.slice(0, 6).map((h) => (
                        <li key={h} className="flex items-start gap-2">
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-gold-600"
                            aria-hidden
                          />
                          <span className="text-body-sm text-grey-600">{h}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-7 flex flex-wrap gap-3">
                      <Link
                        href={`/pick-and-drop/${flagship.slug}`}
                        className="btn-navy"
                      >
                        CUST transport &amp; routes
                        <ArrowRight className="h-4 w-4" aria-hidden />
                      </Link>
                      <Link href="/routes" className="btn-outline">
                        Search {totalStops}+ stops
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* ---- Other institutions ---------------------------------------- */}
      <section className="section band-subtle">
        <div className="container-page">
          <SectionHeading
            eyebrow="Who else we serve"
            title="Universities, academies and organisations"
            intro="Beyond CUST, we run daily routes for other universities, academies, corporate offices and call centres across the twin cities."
          />

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((inst, i) => (
              <Reveal key={inst.slug} delay={i * 0.05} className="h-full">
                <article className="card-hover flex h-full flex-col p-6">
                  <span className="pill">
                    <Building2 className="h-3.5 w-3.5" aria-hidden />
                    {inst.type}
                  </span>

                  <h3 className="mt-4 text-heading-3 text-navy-900">
                    <Link
                      href={`/pick-and-drop/${inst.slug}`}
                      className="rounded transition-colors hover:text-navy-700"
                    >
                      {displayName(inst)}
                    </Link>
                  </h3>

                  <p className="mt-1.5 inline-flex items-start gap-1.5 text-caption text-grey-500">
                    <MapPin
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-grey-450"
                      aria-hidden
                    />
                    {inst.location}
                  </p>

                  <p className="mt-3 text-body-sm text-grey-600">
                    {inst.tagline}
                  </p>

                  <Link
                    href={`/pick-and-drop/${inst.slug}`}
                    className="mt-auto inline-flex items-center gap-1.5 pt-5 text-body-sm font-semibold text-navy-700 transition-colors hover:text-navy-900"
                  >
                    Learn more
                    <ArrowRight className="h-4 w-4" aria-hidden />
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---- How it works ---------------------------------------------- */}
      <section className="section">
        <div className="container-page">
          <SectionHeading
            eyebrow="How it works"
            title="Joining a route takes one message"
            align="center"
          />

          <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {HOW_IT_WORKS.map((s, i) => (
              <Reveal key={s.step} delay={i * 0.06} as="li" className="h-full">
                <div className="card h-full p-6">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-navy-900 text-body font-bold text-white">
                    {s.step}
                  </span>
                  <h3 className="mt-4 text-heading-3 text-navy-900">{s.title}</h3>
                  <p className="mt-2 text-body-sm text-grey-600">{s.body}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ---- For organisations ----------------------------------------- */}
      <section className="section band-navy-soft">
        <div className="container-page">
          <div className="card flex flex-col gap-6 p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between lg:p-10">
            <div className="max-w-2xl">
              <span className="eyebrow">For organisations</span>
              <h2 className="mt-4 text-heading-1 text-navy-900">
                Need staff transport for your team?
              </h2>
              <p className="mt-4 text-body text-grey-600">
                We build contracts for universities, schools, offices, call
                centres and industrial sites — sized to your headcount, aligned
                to your shift roster, with monthly invoicing and a named account
                contact. Speak to {site.contact.generalManager.name},{" "}
                {site.contact.generalManager.role}.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <a
                href={waLink(
                  orgMessage,
                  site.contact.generalManager.whatsappRaw,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold"
              >
                Request a proposal
              </a>
              <a
                href={`tel:${site.contact.generalManager.phoneRaw}`}
                className="btn-outline"
              >
                {site.contact.generalManager.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>

      <CTABanner
        title="Not sure if we cover your area?"
        subtitle="Send us your area and your institution — we'll tell you the nearest stop and the monthly fare."
        whatsappMessage={studentMessage}
      />
    </>
  );
}
