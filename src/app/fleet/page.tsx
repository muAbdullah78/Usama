import type { Metadata } from "next";
import Link from "next/link";
import { Users, Check, ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { CTABanner } from "@/components/CTABanner";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { DynamicIcon } from "@/components/ui/DynamicIcon";
import { fleetVehicles, fleetFeatures } from "@/data/vehicles";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Our Fleet — Coasters, Grand Cabins, Hiace & Vans in Islamabad",
  description:
    "The UTS fleet: Toyota Coasters, Grand Cabins, Hiace vans, Changan Karvaan and Suzuki Every. Air-conditioned, GPS tracked, regularly maintained and driven by verified drivers.",
};

export default function FleetPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our fleet"
        title="Modern, maintained and ready every morning."
        subtitle={`From compact vans to 30-seat Coasters, our fleet is built for one job: getting people where they need to be, safely and on time, across ${site.contact.city}.`}
        breadcrumbs={[
          { href: "/", label: "Home" },
          { href: "/fleet", label: "Fleet" },
        ]}
      />

      {/* ---- Vehicles --------------------------------------------------- */}
      <section className="section">
        <div className="container-page">
          <SectionHeading
            eyebrow="Vehicles"
            title="What we operate"
            intro="Every vehicle in the list below runs on our institutional routes and is available to rent."
          />

          <div className="mt-10 space-y-6">
            {fleetVehicles.map((v, i) => (
              <Reveal key={v.slug} delay={i * 0.04}>
                <article className="overflow-hidden rounded-panel border border-grey-200 bg-white shadow-card">
                  <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
                    <PhotoFrame
                      src={v.image}
                      alt={v.name}
                      className="aspect-[16/10] w-full lg:aspect-auto lg:h-full lg:min-h-[15rem]"
                      rounded="rounded-none"
                      sizes="(max-width: 1024px) 100vw, 40vw"
                    />

                    <div className="p-6 sm:p-8">
                      <p className="text-eyebrow uppercase text-gold-700">
                        {v.category}
                      </p>
                      <h3 className="mt-1.5 text-heading-1 text-navy-900">
                        {v.name}
                      </h3>

                      <p className="mt-2 inline-flex items-center gap-2 text-body font-semibold text-grey-600">
                        <Users className="h-4 w-4 text-grey-450" aria-hidden />
                        {v.seats}
                      </p>

                      <p className="mt-4 text-body text-grey-600">{v.blurb}</p>

                      <ul className="mt-5 flex flex-wrap gap-2">
                        {v.bestFor.map((b) => (
                          <li key={b} className="pill">
                            {b}
                          </li>
                        ))}
                      </ul>

                      <div className="mt-6">
                        <Link
                          href={`/rent-a-car/${v.slug}`}
                          className="btn-outline btn-sm"
                        >
                          Details &amp; rate
                          <ArrowRight className="h-4 w-4" aria-hidden />
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---- Fleet features --------------------------------------------- */}
      <section className="section band-subtle">
        <div className="container-page">
          <SectionHeading
            eyebrow="Standards"
            title="What's true of every vehicle"
            align="center"
          />

          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {fleetFeatures.map((f, i) => (
              <Reveal key={f.title} delay={i * 0.05} as="li" className="h-full">
                <div className="card h-full p-6">
                  <span className="icon-tile-gold">
                    <DynamicIcon name={f.icon} className="h-6 w-6" />
                  </span>
                  <h3 className="mt-4 text-heading-3 text-navy-900">
                    {f.title}
                  </h3>
                  <p className="mt-2 text-body-sm text-grey-600">
                    {f.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ---- Pull quote -------------------------------------------------- */}
      <section className="section-tight">
        <div className="container-page">
          <blockquote className="mx-auto max-w-3xl text-center">
            <p className="text-heading-1 text-navy-900">
              &ldquo;Built for comfort. Driven by trust.&rdquo;
            </p>
            <footer className="mt-4 text-body text-grey-600">
              From small vans to large coasters, our diverse fleet is ready to
              meet your transportation needs with professionalism and care.
            </footer>
            <div className="mx-auto mt-6 flex justify-center">
              <span className="rule-gold" />
            </div>
          </blockquote>
        </div>
      </section>

      {/* ---- Safety cross-link ------------------------------------------- */}
      <section className="section-tight">
        <div className="container-page">
          <div className="card flex flex-col items-start gap-5 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div className="max-w-2xl">
              <h2 className="text-heading-2 text-navy-900">
                Every vehicle carries a safety kit
              </h2>
              <p className="mt-2 text-body text-grey-600">
                Seat belts, a first-aid kit and a fire extinguisher in every
                vehicle, plus GPS tracking and verified drivers on every route.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <Link href="/safety" className="btn-navy">
                Our safety standards
              </Link>
              <Link href="/rent-a-car" className="btn-outline">
                Rental rates
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CTABanner
        title="Need a vehicle for your organisation?"
        subtitle="Tell us how many people you move, from where and at what time — we'll recommend the right vehicle and quote it."
        whatsappMessage="Assalam-o-Alaikum UTS! I'd like to discuss vehicles for our requirement."
      />
    </>
  );
}
