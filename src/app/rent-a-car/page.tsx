import type { Metadata } from "next";
import Link from "next/link";
import { Check, X, CalendarDays, Fuel, UserRound, Clock } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { CTABanner } from "@/components/CTABanner";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { VehicleCard } from "@/components/vehicles/VehicleCard";
import { WhatsAppIcon } from "@/components/icons";
import { rentalVehicles } from "@/data/vehicles";
import {
  rentalPriceLabel,
  rentalPriceValue,
  rentalTerms,
  pricesUpdated,
  showPrices,
} from "@/data/pricing";
import { site, waLink } from "@/data/site";

export const metadata: Metadata = {
  title: "Rent a Car in Islamabad & Rawalpindi — Coaster, Grand Cabin & Hiace Rates",
  description:
    "Rent a Toyota Coaster, Grand Cabin, Hiace or Changan Karvaan in Islamabad and Rawalpindi. Published daily rates, professional driver included, fuel excluded. Book on WhatsApp 24/7.",
};

const USE_CASES = [
  {
    title: "Northern Areas Trips",
    body: "Hunza, Skardu, Naran and Swat — drivers who have done the route before, in vehicles rated for mountain roads.",
  },
  {
    title: "Honeymoon & Family Trips",
    body: "Comfortable, private travel for families and couples, with flexible multi-day itineraries.",
  },
  {
    title: "Corporate Trips",
    body: "Client visits, staff retreats and off-sites, with invoicing and a named point of contact.",
  },
  {
    title: "Wedding Events",
    body: "Baraat and guest transport, with multiple vehicles coordinated to arrive together.",
  },
];

const FAQS = [
  {
    q: "Is a driver included in the rate?",
    a: "Yes. Every rate includes a professional, experienced and courteous driver. All our rentals are chauffeur-driven.",
  },
  {
    q: "Is fuel included?",
    a: "No. Fuel is not included in the daily rate and is billed separately.",
  },
  {
    q: "How is the rental charged?",
    a: "All rates are charged strictly on a per-day basis.",
  },
  {
    q: "Do rates change for out-of-city trips?",
    a: "They can. Out-of-city and multi-day bookings are quoted individually — message us on WhatsApp with your destination and dates and we'll confirm the exact rate.",
  },
  {
    q: "How do I book?",
    a: `Message us on WhatsApp at ${site.contact.ceo.phoneDisplay} or call any time — we answer 24/7. Tell us the vehicle, the dates and where you're going.`,
  },
];

export default function RentACarPage() {
  const bookingMessage =
    "Assalam-o-Alaikum UTS! I'd like to book a vehicle. Please share availability and rates.";

  return (
    <>
      <PageHeader
        eyebrow="Rent a Car"
        title="Rent a vehicle, with a driver, by the day."
        subtitle="Coasters, Grand Cabins, Hiace vans and compact vans available across Islamabad, Rawalpindi and all over Pakistan. The same clean, well-maintained vehicles we run on our institutional routes — not a separate, older fleet."
        breadcrumbs={[
          { href: "/", label: "Home" },
          { href: "/rent-a-car", label: "Rent a Car" },
        ]}
      >
        <div className="flex flex-wrap gap-3">
          <a
            href={waLink(bookingMessage, site.contact.ceo.whatsappRaw)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp"
          >
            <WhatsAppIcon className="h-5 w-5" />
            Book on WhatsApp
          </a>
          <a href={`tel:${site.contact.ceo.phoneRaw}`} className="btn-outline">
            Call {site.contact.ceo.phoneDisplay}
          </a>
        </div>

        {/* At-a-glance terms */}
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: UserRound, label: "Driver included" },
            { icon: Fuel, label: "Fuel not included" },
            { icon: CalendarDays, label: "Charged per day" },
            { icon: Clock, label: "24/7 booking" },
          ].map(({ icon: Icon, label }) => (
            <li
              key={label}
              className="flex items-center gap-2.5 rounded-xl border border-grey-200 bg-white px-4 py-3"
            >
              <Icon className="h-5 w-5 shrink-0 text-gold-700" aria-hidden />
              <span className="text-body-sm font-semibold text-navy-800">
                {label}
              </span>
            </li>
          ))}
        </ul>
      </PageHeader>

      {/* ---- Catalogue ------------------------------------------------ */}
      <section className="section">
        <div className="container-page">
          <SectionHeading
            eyebrow="Our vehicles"
            title="Choose your vehicle"
            intro="Every vehicle is air-conditioned, cleaned between bookings and driven by a verified driver. Tap any vehicle for full details."
          />

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {rentalVehicles.map((vehicle, i) => (
              <Reveal key={vehicle.slug} delay={i * 0.05} className="h-full">
                <VehicleCard vehicle={vehicle} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---- Rate table ----------------------------------------------- */}
      <section className="section band-subtle">
        <div className="container-page">
          <SectionHeading
            eyebrow="Rate card"
            title="Daily rental rates"
            intro="All rates include a professional driver. Fuel is billed separately. Rates are charged per day."
          />

          <div className="table-scroll mt-8">
            <table className="w-full min-w-[34rem] border-collapse overflow-hidden rounded-card bg-white text-left shadow-card">
              <caption className="sr-only">
                UTS daily vehicle rental rates, driver included and fuel excluded
              </caption>
              <thead>
                <tr className="bg-navy-900 text-white">
                  <th scope="col" className="px-5 py-4 text-body-sm font-semibold">
                    Vehicle
                  </th>
                  <th scope="col" className="px-5 py-4 text-body-sm font-semibold">
                    Seating
                  </th>
                  <th
                    scope="col"
                    className="px-5 py-4 text-right text-body-sm font-semibold"
                  >
                    Rate {showPrices && <span className="font-normal">/ day</span>}
                  </th>
                </tr>
              </thead>
              <tbody>
                {rentalVehicles.map((v) => {
                  const hasRate = rentalPriceValue(v.slug) !== null;
                  return (
                    <tr
                      key={v.slug}
                      className="border-b border-grey-200 last:border-0"
                    >
                      <th
                        scope="row"
                        className="px-5 py-4 text-body font-semibold text-navy-900"
                      >
                        <Link
                          href={`/rent-a-car/${v.slug}`}
                          className="rounded underline decoration-grey-300 decoration-1 underline-offset-4 transition-colors hover:text-navy-700 hover:decoration-gold-600"
                        >
                          {v.name}
                        </Link>
                      </th>
                      <td className="px-5 py-4 text-body-sm text-grey-600">
                        {v.seats}
                      </td>
                      <td
                        className={`px-5 py-4 text-right ${
                          hasRate
                            ? "text-body font-extrabold text-navy-900"
                            : "text-body-sm font-semibold text-grey-600"
                        }`}
                      >
                        {rentalPriceLabel(v.slug)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <p className="mt-4 text-body-sm text-grey-500">
            Rates effective {pricesUpdated}. {rentalTerms.notes.join(" ")}
          </p>
        </div>
      </section>

      {/* ---- What's included / excluded -------------------------------- */}
      <section className="section">
        <div className="container-page">
          <div className="grid gap-6 lg:grid-cols-2">
            <Reveal>
              <div className="card h-full p-6 sm:p-8">
                <h2 className="text-heading-2 text-navy-900">
                  What&rsquo;s included
                </h2>
                <ul className="mt-5 space-y-3">
                  {rentalTerms.included.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-success-soft">
                        <Check className="h-3.5 w-3.5 text-success" aria-hidden />
                      </span>
                      <span className="text-body text-grey-600">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="card h-full p-6 sm:p-8">
                <h2 className="text-heading-2 text-navy-900">
                  Not included
                </h2>
                <ul className="mt-5 space-y-3">
                  {rentalTerms.excluded.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-grey-100">
                        <X className="h-3.5 w-3.5 text-grey-500" aria-hidden />
                      </span>
                      <span className="text-body text-grey-600">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---- Popular with ---------------------------------------------- */}
      <section className="section band-navy-soft">
        <div className="container-page">
          <SectionHeading
            eyebrow="Popular with"
            title="What people rent from us for"
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {USE_CASES.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.05} className="h-full">
                <div className="card h-full p-5 sm:p-6">
                  <div className="rule-gold" />
                  <h3 className="mt-4 text-heading-3 text-navy-900">{c.title}</h3>
                  <p className="mt-2 text-body-sm text-grey-600">{c.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---- FAQ -------------------------------------------------------- */}
      <section className="section">
        <div className="container-page">
          <SectionHeading eyebrow="Questions" title="Before you book" />
          <div className="mt-8 max-w-3xl divide-y divide-grey-200 overflow-hidden rounded-card border border-grey-200 bg-white">
            {FAQS.map((f) => (
              <details key={f.q} className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-body font-semibold text-navy-900 transition-colors hover:bg-grey-50 sm:px-6">
                  {f.q}
                  <span
                    className="shrink-0 text-gold-700 transition-transform group-open:rotate-45"
                    aria-hidden
                  >
                    +
                  </span>
                </summary>
                <div className="px-5 pb-5 text-body-sm text-grey-600 sm:px-6">
                  {f.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        title="Need a vehicle today?"
        subtitle="Tell us the vehicle, the dates and where you're going — we'll confirm availability and the exact rate, usually within minutes."
        whatsappMessage={bookingMessage}
      />
    </>
  );
}
