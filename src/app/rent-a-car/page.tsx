import type { Metadata } from "next";
import { Users, ArrowRight, Clock, Fuel } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { CTABanner } from "@/components/CTABanner";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { DynamicIcon } from "@/components/ui/DynamicIcon";
import { vehicles, rentFeatures, rentUseCases } from "@/data/vehicles";
import { waLink } from "@/data/site";
import { WhatsAppIcon } from "@/components/icons";

const description =
  "UTS Rent-a-Car: Toyota Coaster, Grand Cabin, Hiace Commuter and Changan Karvaan with professional drivers for tours, weddings, corporate and family travel across Pakistan.";

export const metadata: Metadata = {
  title: "Rent a Car — Vans & Coaches with Driver",
  description,
  alternates: { canonical: "/rent-a-car" },
  openGraph: {
    title: "UTS Rent-a-Car — Coaster, Grand Cabin, Hiace & Karvaan",
    description,
    url: "/rent-a-car",
  },
  twitter: { title: "UTS Rent-a-Car", description },
};

export default function RentACarPage() {
  return (
    <>
      <PageHeader
        eyebrow="Rent a Car"
        title="Premium rentals, professional drivers"
        subtitle="From 7-seater vans to 30-seater coaches — clean, well-maintained vehicles with experienced drivers for northern trips, weddings, corporate travel and family outings. With driver, rates per day."
      >
        <div className="flex flex-wrap gap-3">
          <a
            href={waLink(
              "Hi UTS! I'd like a rental quote. Vehicle / dates / route:"
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold"
          >
            <WhatsAppIcon className="h-5 w-5" />
            Get a quote
          </a>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-white">
            <Clock className="h-4 w-4 text-gold-400" />
            24/7 service
          </span>
        </div>
      </PageHeader>

      {/* Fleet */}
      <section className="section">
        <div className="container-page">
          <SectionHeading
            eyebrow="Our fleet"
            title="Pick the ride that fits your group"
            intro="Rates are quoted per day and vary with route and season, so we keep them off the page — message us for a live quote in minutes."
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {vehicles.map((v, i) => (
              <Reveal key={v.slug} delay={(i % 2) * 0.08}>
                <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-navy-100 bg-white shadow-card transition-all duration-300 hover:-translate-y-1">
                  <div className="relative">
                    <PhotoFrame
                      src={v.image}
                      alt={`${v.name} — ${v.category}`}
                      className="aspect-[16/9] w-full"
                      sizes="(max-width: 640px) 90vw, 560px"
                      rounded="rounded-none"
                      label={`${v.name} photo coming soon`}
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-navy-950/90 px-3 py-1 text-xs font-semibold text-gold-400 backdrop-blur">
                      {v.category}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-bold text-navy-900">
                        {v.name}
                      </h3>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-navy-50 px-3 py-1 text-sm font-semibold text-navy-800">
                        <Users className="h-4 w-4" />
                        {v.seats}
                      </span>
                    </div>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-navy-600">
                      {v.blurb}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {v.bestFor.map((b) => (
                        <span
                          key={b}
                          className="rounded-full bg-gold-500/10 px-2.5 py-1 text-xs font-medium text-gold-700"
                        >
                          {b}
                        </span>
                      ))}
                    </div>
                    <a
                      href={waLink(
                        `Hi UTS! I'd like to rent the ${v.name} (${v.seats}). Dates / route:`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-navy mt-6 w-full"
                    >
                      Get {v.name} quote
                      <ArrowRight className="h-4 w-4" />
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section bg-navy-950 text-white">
        <div className="container-page">
          <SectionHeading
            eyebrow="Why rent with UTS"
            title="Comfort, trust & class in every journey"
            light
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {rentFeatures.map((f, i) => (
              <Reveal key={f.title} delay={(i % 4) * 0.07}>
                <div className="h-full rounded-2xl border border-white/10 bg-white/[0.04] p-6">
                  <div className="grid h-12 w-12 place-items-center rounded-xl bg-gold-500 text-navy-950">
                    <DynamicIcon name={f.icon} className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-bold text-white">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy-200">
                    {f.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-12 rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:p-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-gold-400">
                  Available for
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {rentUseCases.map((u) => (
                    <span
                      key={u}
                      className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-sm text-white"
                    >
                      {u}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-2 rounded-xl bg-white/5 px-4 py-3 text-sm text-navy-100">
                <Fuel className="h-5 w-5 text-gold-400" />
                With driver · without fuel
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTABanner
        title="Book your vehicle today"
        subtitle="Tell us the vehicle, dates and route on WhatsApp and we'll send a per-day quote right away."
        whatsappMessage="Hi UTS! I'd like to book a rental vehicle. Details:"
      />
    </>
  );
}
