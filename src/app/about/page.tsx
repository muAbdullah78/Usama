import type { Metadata } from "next";
import Link from "next/link";
import { Rocket, Building2, TrendingUp, HeartHandshake, Users } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { CTABanner } from "@/components/CTABanner";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { DynamicIcon } from "@/components/ui/DynamicIcon";
import { site } from "@/data/site";

const description =
  "Usama Transport Solution has provided safe, reliable pick & drop across Islamabad and Rawalpindi since 2020 — for universities, schools, colleges, offices and call centres. 20,000+ satisfied customers.";

export const metadata: Metadata = {
  title: "About UTS — Transport Company in Islamabad & Rawalpindi Since 2020",
  description,
};

const TIMELINE = [
  {
    year: "2020",
    title: "The beginning",
    body: "Started with a small fleet and a big dream to make daily commuting reliable and comfortable.",
    icon: Rocket,
  },
  {
    year: "2021",
    title: "Building foundation",
    body: "Expanded routes, strengthened operations and earned trust through consistent service.",
    icon: Building2,
  },
  {
    year: "2022",
    title: "Expansion",
    body: "Increased fleet size, added new vehicles and served more institutions and organizations.",
    icon: TrendingUp,
  },
  {
    year: "2023",
    title: "Growing together",
    body: "Introduced modern systems, optimized routes and enhanced customer experience.",
    icon: HeartHandshake,
  },
  {
    year: "2024",
    title: "Leading the way",
    body: "20,000+ satisfied customers and continuing our journey towards excellence.",
    icon: Users,
  },
];

const VALUES = [
  {
    icon: "shield-check",
    title: "Safety first",
    body: "Passenger safety is our top priority in every decision we make.",
  },
  {
    icon: "star",
    title: "Customer satisfaction",
    body: "We are committed to exceeding customer expectations every day.",
  },
  {
    icon: "clock",
    title: "Reliability",
    body: "You can count on us for punctual, consistent and dependable service.",
  },
  {
    icon: "badge",
    title: "Professionalism",
    body: "We maintain high standards in our people, operations and service delivery.",
  },
  {
    icon: "scale",
    title: "Integrity",
    body: "We operate with honesty, transparency and strong ethical values.",
  },
  {
    icon: "lightbulb",
    title: "Innovation",
    body: "We embrace new ideas and technology to deliver better solutions.",
  },
  {
    icon: "users",
    title: "Teamwork",
    body: "Our strength lies in our team and our collaborative approach.",
  },
  {
    icon: "trending-up",
    title: "Continuous improvement",
    body: "We continuously improve our processes to serve you better.",
  },
];

export default function AboutPage() {
  const leadership = [
    {
      name: site.contact.ceo.name,
      role: site.contact.ceo.role,
      image: site.images.founder,
      note: `${site.founder.alma} · Founded UTS in ${site.foundedYear}`,
    },
    {
      name: site.contact.generalManager.name,
      role: site.contact.generalManager.role,
      image: null as string | null,
      note: "Leads day-to-day operations and institutional accounts",
    },
  ];

  return (
    <>
      <PageHeader
        eyebrow="About UTS"
        title="Moving people across the twin cities since 2020."
        subtitle={`Usama Transport Solution is one of the leading transportation providers in ${site.contact.city}, offering safe, reliable and comfortable pick & drop for universities, offices, schools, colleges and corporate organisations.`}
        breadcrumbs={[
          { href: "/", label: "Home" },
          { href: "/about", label: "About" },
        ]}
      />

      {/* ---- Story + stats ---------------------------------------------- */}
      <section className="section">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-14">
            <div>
              <span className="eyebrow">Our story</span>
              <h2 className="mt-4 text-heading-1 text-navy-900">
                From a single route to a wide network
              </h2>
              <p className="mt-5 text-body-lg text-grey-600">
                {site.founder.story}
              </p>
              <p className="mt-4 text-body text-grey-600">
                {site.commitment}
              </p>
              <blockquote className="mt-6 border-l-2 border-gold-500 pl-5">
                <p className="text-body-lg font-medium italic text-navy-800">
                  &ldquo;{site.purposeQuote}&rdquo;
                </p>
              </blockquote>
            </div>

            <dl className="grid grid-cols-2 gap-4 self-start">
              {[
                { v: `${site.stats.yearsExperience}+`, l: "Years of experience" },
                { v: site.stats.satisfiedCustomers, l: "Satisfied customers" },
                { v: "5", l: "Vehicle types" },
                { v: "24/7", l: "Support" },
              ].map((s) => (
                <div key={s.l} className="card p-5">
                  <dt className="sr-only">{s.l}</dt>
                  <dd>
                    <span className="block text-display-2 font-extrabold text-navy-900">
                      {s.v}
                    </span>
                    <span className="mt-1 block text-caption text-grey-500">
                      {s.l}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* ---- Timeline ---------------------------------------------------- */}
      <section className="section band-subtle">
        <div className="container-page">
          <SectionHeading
            eyebrow="Our journey"
            title="How we grew"
            intro="Driven by purpose, built on trust."
          />

          <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {TIMELINE.map((t, i) => (
              <Reveal key={t.year} delay={i * 0.06} as="li" className="h-full">
                <div className="card relative h-full p-5">
                  <span className="icon-tile-gold">
                    <t.icon className="h-6 w-6" aria-hidden />
                  </span>
                  <p className="mt-4 text-heading-2 font-extrabold text-navy-900">
                    {t.year}
                  </p>
                  <h3 className="mt-1 text-body font-bold uppercase tracking-wide text-gold-700">
                    {t.title}
                  </h3>
                  <p className="mt-2 text-body-sm text-grey-600">{t.body}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ---- Vision & mission -------------------------------------------- */}
      <section className="section">
        <div className="container-page">
          <div className="grid gap-6 lg:grid-cols-2">
            <Reveal>
              <div className="card h-full p-6 sm:p-8">
                <span className="eyebrow">Our vision</span>
                <p className="mt-5 text-body-lg text-grey-600">{site.vision}</p>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="card h-full p-6 sm:p-8">
                <span className="eyebrow">Our mission</span>
                <p className="mt-5 text-body-lg text-grey-600">{site.mission}</p>
              </div>
            </Reveal>
          </div>

          <blockquote className="mx-auto mt-12 max-w-3xl text-center">
            <p className="text-heading-1 text-navy-900">
              &ldquo;We don&rsquo;t just transport people — we connect
              destinations and build trust.&rdquo;
            </p>
            <div className="mx-auto mt-6 flex justify-center">
              <span className="rule-gold" />
            </div>
          </blockquote>
        </div>
      </section>

      {/* ---- Core values -------------------------------------------------- */}
      <section className="section band-navy-soft">
        <div className="container-page">
          <SectionHeading
            eyebrow="Core values"
            title="What we hold ourselves to"
            align="center"
          />

          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.04} as="li" className="h-full">
                <div className="card h-full p-5">
                  <span className="icon-tile">
                    <DynamicIcon name={v.icon} className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-heading-3 text-navy-900">
                    {v.title}
                  </h3>
                  <p className="mt-2 text-body-sm text-grey-600">{v.body}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ---- Leadership ---------------------------------------------------- */}
      <section className="section">
        <div className="container-page">
          <SectionHeading
            eyebrow="Leadership"
            title="The people behind UTS"
          />

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:max-w-3xl">
            {leadership.map((p, i) => (
              <Reveal key={p.name} delay={i * 0.08} className="h-full">
                <article className="card-hover h-full overflow-hidden">
                  <PhotoFrame
                    src={p.image}
                    alt={`${p.name}, ${p.role}`}
                    className="aspect-[4/5] w-full"
                    rounded="rounded-none"
                    sizes="(max-width: 640px) 100vw, 40vw"
                    label="Photo coming soon"
                  />
                  <div className="p-5">
                    <h3 className="text-heading-3 text-navy-900">{p.name}</h3>
                    <p className="mt-1 text-body-sm font-semibold text-gold-700">
                      {p.role}
                    </p>
                    <p className="mt-2 text-body-sm text-grey-600">{p.note}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/safety" className="btn-outline">
              Our safety standards
            </Link>
            <Link href="/pick-and-drop" className="btn-outline">
              Who we serve
            </Link>
          </div>
        </div>
      </section>

      <CTABanner
        title="Work with us"
        subtitle="Whether you're an institution looking for a transport partner or a family planning a trip — we'd like to hear from you."
        whatsappMessage="Assalam-o-Alaikum UTS! I'd like to learn more about working with you."
      />
    </>
  );
}
