import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, ArrowRight, ArrowLeft } from "lucide-react";
import { CTABanner } from "@/components/CTABanner";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { DynamicIcon } from "@/components/ui/DynamicIcon";
import { VehicleCard } from "@/components/vehicles/VehicleCard";
import { WhatsAppIcon } from "@/components/icons";
import { publishedServices, getService } from "@/data/services";
import { getVehicle } from "@/data/vehicles";
import { site, waLink } from "@/data/site";

export function generateStaticParams() {
  return publishedServices.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return { title: "Service not found" };

  return {
    title: `${service.title} in Islamabad & Rawalpindi`,
    description: `${service.cardDescription} Provided by Usama Transport Solution across Islamabad and Rawalpindi.`,
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getService(slug);

  if (!service || !service.published) notFound();

  const vehicles = service.recommendedVehicles
    .map((s) => getVehicle(s))
    .filter((v): v is NonNullable<typeof v> => Boolean(v));

  const related = publishedServices
    .filter((s) => s.group === service.group && s.slug !== service.slug)
    .slice(0, 3);

  const contact = service.isContract
    ? site.contact.generalManager
    : site.contact.ceo;

  const message = service.isContract
    ? `Assalam-o-Alaikum UTS! We'd like a proposal for ${service.title}. Our requirement is: `
    : `Assalam-o-Alaikum UTS! I'd like to book ${service.title}. Details: `;

  const ctaLabel = service.isContract ? "Request a proposal" : "Book on WhatsApp";

  const isEducationOrCorporate =
    service.group === "education" || service.group === "corporate";

  return (
    <>
      {/* ---- Hero ------------------------------------------------------ */}
      <section className="border-b border-grey-200 bg-gradient-to-b from-navy-50 to-white">
        <div className="container-page py-10 sm:py-14 lg:py-16">
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 rounded text-body-sm font-semibold text-navy-700 transition-colors hover:text-navy-900"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden />
            All services
          </Link>

          <span className="icon-tile mt-6 flex">
            <DynamicIcon name={service.icon} className="h-6 w-6" />
          </span>

          <h1 className="mt-5 max-w-3xl text-display-2 text-navy-900">
            {service.title}
          </h1>

          <p className="mt-5 max-w-2xl text-body-lg text-grey-600">
            {service.description}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={waLink(message, contact.whatsappRaw)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp"
            >
              <WhatsAppIcon className="h-5 w-5" />
              {ctaLabel}
            </a>
            <a href={`tel:${contact.phoneRaw}`} className="btn-outline">
              Call {contact.phoneDisplay}
            </a>
          </div>

          {service.isContract && (
            <p className="mt-4 text-body-sm text-grey-500">
              Contracts include monthly invoicing and a named account contact —
              speak to {contact.name}, {contact.role}.
            </p>
          )}
        </div>
      </section>

      {/* ---- What's included -------------------------------------------- */}
      <section className="section">
        <div className="container-page">
          <SectionHeading eyebrow="What's included" title="What you get" />

          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {service.includes.map((item, i) => (
              <Reveal key={item} delay={i * 0.04} as="li" className="h-full">
                <div className="card flex h-full items-start gap-3 p-5">
                  <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold-100">
                    <Check className="h-3.5 w-3.5 text-gold-800" aria-hidden />
                  </span>
                  <span className="text-body-sm text-grey-600">{item}</span>
                </div>
              </Reveal>
            ))}
          </ul>

          {isEducationOrCorporate && (
            <div className="mt-8">
              <Link href="/pick-and-drop" className="btn-outline">
                See the institutions we serve
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* ---- Recommended vehicles ---------------------------------------- */}
      {vehicles.length > 0 && (
        <section className="section band-subtle">
          <div className="container-page">
            <SectionHeading
              eyebrow="Vehicles"
              title="What we usually assign"
              intro={
                service.isContract
                  ? "The vehicle is matched to your group size and route. These are the ones we most often use for this service."
                  : "Pick a vehicle below, or tell us your group size and we'll recommend one."
              }
            />

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {vehicles.map((v, i) => (
                <Reveal key={v.slug} delay={i * 0.05} className="h-full">
                  <VehicleCard
                    vehicle={v}
                    showPrice={!service.isContract}
                    showFeatures={false}
                  />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ---- Related services -------------------------------------------- */}
      {related.length > 0 && (
        <section className="section">
          <div className="container-page">
            <h2 className="text-heading-1 text-navy-900">Related services</h2>

            <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((s, i) => (
                <Reveal key={s.slug} delay={i * 0.05} as="li" className="h-full">
                  <Link
                    href={`/services/${s.slug}`}
                    className="card-hover flex h-full flex-col p-5"
                  >
                    <span className="icon-tile">
                      <DynamicIcon name={s.icon} className="h-6 w-6" />
                    </span>
                    <span className="mt-4 text-heading-3 text-navy-900">
                      {s.title}
                    </span>
                    <span className="mt-2 text-body-sm text-grey-600">
                      {s.cardDescription}
                    </span>
                  </Link>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>
      )}

      <CTABanner
        title={service.title}
        subtitle={
          service.isContract
            ? "Tell us your headcount, timings and locations — we'll put a proposal together."
            : "Tell us your dates and group size — we'll confirm availability and the exact rate."
        }
        whatsappMessage={message}
      />
    </>
  );
}
