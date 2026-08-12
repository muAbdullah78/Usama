import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  BadgeCheck,
  MapPin,
  Check,
  ArrowRight,
  ArrowLeft,
  Landmark,
  Building2,
} from "lucide-react";
import { CTABanner } from "@/components/CTABanner";
import { PortalSteps } from "@/components/PortalSteps";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { CopyField } from "@/components/ui/CopyField";
import { WhatsAppIcon } from "@/components/icons";
import {
  publishedInstitutions,
  getInstitution,
  displayName,
} from "@/data/institutions";
import { routeGroups, totalStops } from "@/data/routes";
import { site, waLink } from "@/data/site";

/**
 * UTS transport fee bank details.
 *
 * Deliberately defined HERE and rendered only when `showStudentPortal` is
 * true (CUST only) — these details should not appear on the general
 * corporate pages of the site.
 */
const BANK_DETAILS = {
  accountTitle: "Usama Khan",
  bank: "Habib Bank Limited (HBL)",
  accountNumber: "22497948711603",
  iban: "PK74HABB0022497948711603",
};

export function generateStaticParams() {
  return publishedInstitutions.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const inst = getInstitution(slug);
  if (!inst) return { title: "Not found" };

  const name = displayName(inst);
  return {
    title: `${name} Transport — Pick & Drop by UTS`,
    description: `${inst.tagline} ${inst.description.slice(0, 110)}…`.slice(0, 158),
  };
}

export default async function InstitutionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const inst = getInstitution(slug);

  if (!inst || !inst.published) notFound();

  const name = displayName(inst);
  const groups = inst.routeGroupId ? routeGroups : [];
  const isCorporate = inst.type === "Corporate";

  const contact = isCorporate
    ? site.contact.generalManager
    : site.contact.ceo;
  const message = isCorporate
    ? `Assalam-o-Alaikum UTS! We'd like a staff transport proposal. Organisation: `
    : `Assalam-o-Alaikum UTS! I'd like to join the ${name} pick & drop route. My area is: `;

  return (
    <>
      {/* ---- Hero ------------------------------------------------------ */}
      <section className="border-b border-grey-200 bg-gradient-to-b from-navy-50 to-white">
        <div className="container-page py-10 sm:py-14">
          <Link
            href="/pick-and-drop"
            className="inline-flex items-center gap-1.5 rounded text-body-sm font-semibold text-navy-700 transition-colors hover:text-navy-900"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden />
            All pick &amp; drop
          </Link>

          <div className="mt-6 grid gap-8 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-12">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="pill">
                  <Building2 className="h-3.5 w-3.5" aria-hidden />
                  {inst.type}
                </span>
                {inst.officialPartner && (
                  <span className="pill-gold">
                    <BadgeCheck className="h-4 w-4" aria-hidden />
                    Official Transport Partner
                  </span>
                )}
              </div>

              <h1 className="mt-4 text-display-2 text-navy-900">{name}</h1>

              <p className="mt-3 inline-flex items-start gap-1.5 text-body-sm text-grey-500">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-grey-450"
                  aria-hidden
                />
                {inst.address ?? inst.location}
              </p>

              <p className="mt-5 text-body-lg text-grey-600">{inst.description}</p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={waLink(message, contact.whatsappRaw)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  {isCorporate ? "Request a proposal" : "Find my route"}
                </a>
                <a href={`tel:${contact.phoneRaw}`} className="btn-outline">
                  Call {contact.phoneDisplay}
                </a>
              </div>
            </div>

            <PhotoFrame
              src={inst.image ?? inst.logo}
              alt={name}
              className="aspect-[16/10] w-full"
              sizes="(max-width: 1024px) 100vw, 45vw"
              priority
            />
          </div>
        </div>
      </section>

      {/* ---- Highlights -------------------------------------------------- */}
      <section className="section">
        <div className="container-page">
          <SectionHeading
            eyebrow="What you get"
            title={`Our service at ${inst.shortName}`}
          />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {inst.highlights.map((h, i) => (
              <Reveal key={h} delay={i * 0.04} as="li" className="h-full">
                <div className="card flex h-full items-start gap-3 p-5">
                  <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold-100">
                    <Check className="h-3.5 w-3.5 text-gold-800" aria-hidden />
                  </span>
                  <span className="text-body-sm text-grey-600">{h}</span>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ---- Route network (CUST only, for now) --------------------------- */}
      {groups.length > 0 && (
        <section className="section band-subtle">
          <div className="container-page">
            <SectionHeading
              eyebrow="Route network"
              title={`${groups.length} route corridors, ${totalStops}+ stops`}
              intro="Our routes are grouped into corridors across Islamabad, Rawalpindi and Wah Cantt. Find your area below, or search the full stop list."
            />

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {groups.map((g, i) => (
                <Reveal key={g.id} delay={i * 0.04} className="h-full">
                  <div className="card h-full p-5 sm:p-6">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-navy-900 text-body-sm font-bold text-white">
                        {g.id}
                      </span>
                      <div className="min-w-0">
                        <h3 className="truncate text-heading-3 text-navy-900">
                          {g.name}
                        </h3>
                        <p className="text-caption text-grey-500">{g.region}</p>
                      </div>
                    </div>

                    <p className="mt-3 text-body-sm text-grey-600">{g.summary}</p>

                    <ul className="mt-4 flex flex-wrap gap-1.5">
                      {g.landmarks.map((l) => (
                        <li key={l} className="pill text-caption">
                          {l}
                        </li>
                      ))}
                    </ul>

                    <p className="mt-4 text-caption text-grey-500">
                      {g.stops.length} stops on this corridor
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>

            <div className="mt-8">
              <Link href="/routes" className="btn-navy">
                Search all {totalStops}+ stops
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* ---- Student portal + fee (CUST only) ----------------------------- */}
      {inst.showStudentPortal && (
        <>
          <PortalSteps />

          <section className="section band-navy-soft pt-0">
            <div className="container-page">
              <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr]">
                <div>
                  <span className="eyebrow">Pay your fee</span>
                  <h2 className="mt-4 text-heading-1 text-navy-900">
                    Transport fee payment details
                  </h2>
                  <p className="mt-4 text-body text-grey-600">
                    Transfer the exact fee to the account below, then upload your
                    payment screenshot on the{" "}
                    <a
                      href={site.portal.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-underline"
                    >
                      Student Portal
                    </a>{" "}
                    to confirm. Your fee stays marked unpaid until the
                    confirmation is submitted.
                  </p>
                  <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-gold-600/35 bg-gold-50 px-4 py-3 text-body-sm text-navy-800">
                    <Landmark
                      className="mt-0.5 h-5 w-5 shrink-0 text-gold-700"
                      aria-hidden
                    />
                    <span>
                      Always double-check the account title reads{" "}
                      <strong className="font-semibold">
                        {BANK_DETAILS.accountTitle}
                      </strong>{" "}
                      before sending.
                    </span>
                  </div>
                </div>

                <div className="card p-6">
                  <div className="flex items-center gap-3 border-b border-grey-200 pb-4">
                    <Building2 className="h-6 w-6 text-navy-800" aria-hidden />
                    <div>
                      <p className="font-bold text-navy-900">
                        {BANK_DETAILS.bank}
                      </p>
                      <p className="text-caption text-grey-500">
                        Account details
                      </p>
                    </div>
                  </div>
                  <div className="mt-4 space-y-3">
                    <CopyField
                      label="Account Title"
                      value={BANK_DETAILS.accountTitle}
                    />
                    <CopyField
                      label="Account Number"
                      value={BANK_DETAILS.accountNumber}
                    />
                    <CopyField label="IBAN" value={BANK_DETAILS.iban} />
                  </div>
                </div>
              </div>
            </div>
          </section>
        </>
      )}

      <CTABanner
        title={`Ride with UTS at ${inst.shortName}`}
        subtitle={
          isCorporate
            ? "Tell us your headcount, shift timings and locations — we'll put a proposal together."
            : "Send us your area and we'll tell you the nearest stop and the monthly fare."
        }
        whatsappMessage={message}
      />
    </>
  );
}
