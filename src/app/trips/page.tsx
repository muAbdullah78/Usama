import type { Metadata } from "next";
import { Mountain, Check } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { CTABanner } from "@/components/CTABanner";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { tripDestinations, tripPerks } from "@/data/trips";
import { waLink } from "@/data/site";
import { WhatsAppIcon } from "@/components/icons";

const description =
  "Every semester UTS runs student trips to Hunza, Skardu, Naran, Swat and more — at student-adjusted prices. Custom family and corporate tours available too.";

export const metadata: Metadata = {
  title: "Trips & Tours — Student Trips to Northern Pakistan",
  description,
  alternates: { canonical: "/trips" },
  openGraph: {
    title: "UTS Trips & Tours — student trips to northern Pakistan",
    description,
    url: "/trips",
  },
  twitter: { title: "UTS Trips & Tours", description },
};

export default function TripsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Trips & Tours"
        title="Adventure, the UTS way"
        subtitle="Every semester we take students to the most beautiful corners of Pakistan — organised, safe and priced so students can actually go. Planning your own trip? We do custom and corporate tours too."
      >
        <a
          href={waLink(
            "Hi UTS! I'm interested in the next student trip. Can you share the details?"
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-gold"
        >
          <WhatsAppIcon className="h-5 w-5" />
          Ask about the next trip
        </a>
      </PageHeader>

      {/* Perks */}
      <section className="section">
        <div className="container-page">
          <SectionHeading
            eyebrow="Why UTS trips"
            title="Travel with confidence"
            intro="The same safe, reliable service you trust for the daily commute — now taking you somewhere beautiful."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {tripPerks.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.07}>
                <div className="h-full rounded-2xl border border-navy-100 bg-white p-6 shadow-card">
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-navy-950 text-gold-400">
                    <Check className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-bold text-navy-900">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy-600">
                    {p.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Destinations */}
      <section className="section bg-navy-50/50 pt-0">
        <div className="container-page">
          <SectionHeading
            eyebrow="Where we go"
            title="Popular UTS destinations"
            intro="A taste of the trips UTS runs through the year. Exact itineraries and dates are announced each semester — ask us what's next."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {tripDestinations.map((t, i) => (
              <Reveal key={t.name} delay={(i % 3) * 0.08}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-card transition-all duration-300 hover:-translate-y-1">
                  <PhotoFrame
                    src={t.image}
                    alt={`${t.name}, ${t.region}`}
                    className="aspect-[16/10] w-full"
                    sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 380px"
                    rounded="rounded-none"
                    label="Trip photo coming soon"
                  />
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold-700">
                      <Mountain className="h-4 w-4" />
                      {t.region}
                    </div>
                    <h3 className="mt-2 text-xl font-bold text-navy-900">
                      {t.name}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-navy-600">
                      {t.blurb}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {t.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-navy-50 px-2.5 py-1 text-xs font-medium text-navy-700"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        title="Plan your own group trip"
        subtitle="Family holiday, university society tour, corporate retreat or honeymoon — tell us where and when, and UTS will arrange the vehicle, driver and route."
        whatsappMessage="Hi UTS! I'd like to plan a custom trip. Here are my details:"
      />
    </>
  );
}
