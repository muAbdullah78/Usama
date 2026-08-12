import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Users, Check, X, ArrowLeft } from "lucide-react";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { VehicleCard } from "@/components/vehicles/VehicleCard";
import { CTABanner } from "@/components/CTABanner";
import { Reveal } from "@/components/ui/Reveal";
import { WhatsAppIcon } from "@/components/icons";
import { rentalVehicles, getVehicle } from "@/data/vehicles";
import {
  rentalPriceLabel,
  rentalPriceValue,
  rentalTerms,
  pricesUpdated,
  showPrices,
} from "@/data/pricing";
import { site, waLink } from "@/data/site";

export function generateStaticParams() {
  return rentalVehicles.map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const vehicle = getVehicle(slug);
  if (!vehicle) return { title: "Vehicle not found" };

  const rate = rentalPriceValue(vehicle.slug);
  const ratePart = rate ? ` from ${rentalPriceLabel(vehicle.slug)} per day.` : ".";

  return {
    title: `${vehicle.name} for Rent in Islamabad & Rawalpindi — ${vehicle.seats}`,
    description: `Rent a ${vehicle.name} (${vehicle.seats}) with a professional driver in Islamabad and Rawalpindi${ratePart} ${vehicle.tagline}`,
  };
}

export default async function VehiclePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const vehicle = getVehicle(slug);

  if (!vehicle || !vehicle.availableForRent) notFound();

  const hasRate = rentalPriceValue(vehicle.slug) !== null;
  const others = rentalVehicles.filter((v) => v.slug !== vehicle.slug).slice(0, 3);
  const bookMessage = `Assalam-o-Alaikum UTS! I'd like to book the ${vehicle.name} (${vehicle.seats}). Please share availability and the current rate.`;

  return (
    <>
      {/* ---- Hero ------------------------------------------------------ */}
      <section className="border-b border-grey-200 bg-gradient-to-b from-navy-50 to-white">
        <div className="container-page py-10 sm:py-14">
          <Link
            href="/rent-a-car"
            className="inline-flex items-center gap-1.5 rounded text-body-sm font-semibold text-navy-700 transition-colors hover:text-navy-900"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden />
            All vehicles
          </Link>

          <div className="mt-6 grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-12">
            <PhotoFrame
              src={vehicle.image}
              alt={vehicle.name}
              className="aspect-[16/10] w-full"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />

            <div>
              <p className="text-eyebrow uppercase text-gold-700">
                {vehicle.category}
              </p>
              <h1 className="mt-2 text-display-2 text-navy-900">{vehicle.name}</h1>

              <p className="mt-3 inline-flex items-center gap-2 text-body-lg font-semibold text-grey-600">
                <Users className="h-5 w-5 text-grey-450" aria-hidden />
                {vehicle.seats}
              </p>

              <p className="mt-5 text-body-lg text-grey-600">{vehicle.blurb}</p>

              {/* Price block */}
              <div className="mt-7 rounded-card border border-grey-200 bg-white p-5 shadow-card">
                <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                  <span
                    className={
                      hasRate
                        ? "text-display-2 font-extrabold text-navy-900"
                        : "text-heading-2 font-bold text-navy-800"
                    }
                  >
                    {rentalPriceLabel(vehicle.slug)}
                  </span>
                  {hasRate && showPrices && (
                    <span className="text-body font-medium text-grey-500">
                      per day
                    </span>
                  )}
                </div>
                <p className="mt-2 text-body-sm text-grey-500">
                  Driver included · Fuel not included · Charged per day
                  {hasRate && ` · Rates effective ${pricesUpdated}`}
                </p>

                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href={waLink(bookMessage, site.contact.ceo.whatsappRaw)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-whatsapp flex-1 sm:flex-none"
                  >
                    <WhatsAppIcon className="h-5 w-5" />
                    Book on WhatsApp
                  </a>
                  <a
                    href={`tel:${site.contact.ceo.phoneRaw}`}
                    className="btn-outline"
                  >
                    Call {site.contact.ceo.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---- Details --------------------------------------------------- */}
      <section className="section">
        <div className="container-page">
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="card p-6">
              <h2 className="text-heading-3 text-navy-900">Features</h2>
              <ul className="mt-4 space-y-2.5">
                {vehicle.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-gold-600"
                      aria-hidden
                    />
                    <span className="text-body-sm text-grey-600">{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="card p-6">
              <h2 className="text-heading-3 text-navy-900">Best for</h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {vehicle.bestFor.map((b) => (
                  <li key={b} className="pill">
                    {b}
                  </li>
                ))}
              </ul>
            </div>

            <div className="card p-6">
              <h2 className="text-heading-3 text-navy-900">Rental terms</h2>
              <ul className="mt-4 space-y-2.5">
                {rentalTerms.included.map((t) => (
                  <li key={t} className="flex items-start gap-2.5">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-success"
                      aria-hidden
                    />
                    <span className="text-body-sm text-grey-600">{t}</span>
                  </li>
                ))}
                {rentalTerms.excluded.map((t) => (
                  <li key={t} className="flex items-start gap-2.5">
                    <X
                      className="mt-0.5 h-4 w-4 shrink-0 text-grey-450"
                      aria-hidden
                    />
                    <span className="text-body-sm text-grey-600">{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Gallery slots — appear automatically once photos are added. */}
          {vehicle.gallery.length > 0 && (
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {vehicle.gallery.map((src, i) => (
                <PhotoFrame
                  key={src}
                  src={src}
                  alt={`${vehicle.name} photo ${i + 1}`}
                  className="aspect-[16/10] w-full"
                  sizes="(max-width: 640px) 100vw, 33vw"
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ---- Other vehicles -------------------------------------------- */}
      {others.length > 0 && (
        <section className="section band-subtle">
          <div className="container-page">
            <h2 className="text-heading-1 text-navy-900">Other vehicles</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((v, i) => (
                <Reveal key={v.slug} delay={i * 0.05} className="h-full">
                  <VehicleCard vehicle={v} showFeatures={false} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <CTABanner
        title={`Book the ${vehicle.name}`}
        subtitle="Tell us your dates and destination and we'll confirm availability and the exact rate."
        whatsappMessage={bookMessage}
      />
    </>
  );
}
