import type { Metadata } from "next";
import Link from "next/link";
import { Instagram, ArrowRight, Target, Heart, TrendingUp } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { CTABanner } from "@/components/CTABanner";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { stats } from "@/data/content";
import { site } from "@/data/site";

const description =
  "The story of Usama Transport Solution — how a CUST student's idea grew into the university's official transport partner and the largest student network in Islamabad & Rawalpindi.";

export const metadata: Metadata = {
  title: "About — Founded by a CUST Graduate, for Students",
  description,
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Usama Transport Solution (UTS)",
    description,
    url: "/about",
  },
  twitter: { title: "About UTS", description },
};

const values = [
  {
    icon: Heart,
    title: "Students first",
    desc: "Every decision — routes, timings, fares, trips — is made with student life in mind. It's who we are.",
  },
  {
    icon: Target,
    title: "Reliability, always",
    desc: "Being on time isn't a bonus, it's the whole job. Thousands of students plan their day around us.",
  },
  {
    icon: TrendingUp,
    title: "Growing responsibly",
    desc: "From one route to the largest network at CUST — we grow by earning trust, ride after ride.",
  },
];

const journey = [
  {
    year: "The idea",
    text: "A CUST student notices there's no university transport — and that classmates struggle to get to campus safely and affordably.",
  },
  {
    year: "The first route",
    text: "Usama Khan launches UTS with a single route, driven by a simple promise: safe, reliable, reasonable transport.",
  },
  {
    year: "Growing fast",
    text: "Word spreads. More routes open across Islamabad and Rawalpindi as students switch to UTS for the daily commute.",
  },
  {
    year: "Official partner",
    text: "UTS becomes CUST's official transport partner — and the largest student transport network on campus.",
  },
  {
    year: "Beyond the commute",
    text: "Semester trips to the north and a private rent-a-car fleet turn UTS into a full transport solution.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About UTS"
        title="Built by a student, for students"
        subtitle="Usama Transport Solution began with one person solving a problem he lived every day. Today it moves thousands of CUST students — and it still runs on the same promise."
      />

      {/* Founder */}
      <section className="section">
        <div className="container-page grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <div className="relative mx-auto w-full max-w-md">
              <PhotoFrame
                src={site.images.founder}
                alt={`${site.founder.name}, ${site.founder.role} of ${site.name}`}
                className="aspect-[4/5] w-full shadow-soft"
                sizes="(max-width: 1024px) 90vw, 440px"
                rounded="rounded-3xl"
                label="Founder photo coming soon"
              />
              <div className="absolute -bottom-5 left-1/2 w-[85%] -translate-x-1/2 rounded-2xl border border-navy-100 bg-white p-4 text-center shadow-card">
                <p className="font-display text-lg font-bold text-navy-900">
                  {site.founder.name}
                </p>
                <p className="text-xs uppercase tracking-widest text-gold-700">
                  {site.founder.role} · {site.founder.alma}
                </p>
              </div>
            </div>
          </Reveal>

          <div>
            <span className="eyebrow">The founder</span>
            <h2 className="heading-2 mt-4 text-navy-900">
              Meet {site.founder.name}
            </h2>
            <p className="mt-5 leading-relaxed text-navy-600">
              {site.founder.story}
            </p>
            <blockquote className="mt-6 border-l-4 border-gold-500 bg-navy-50/60 py-4 pl-5 pr-4 text-lg font-medium italic text-navy-800">
              &ldquo;{site.founder.quote}&rdquo;
            </blockquote>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={site.social.founderInstagram}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
              >
                <Instagram className="h-4 w-4" />
                Usama on Instagram
              </a>
              <Link href="/contact" className="btn-navy">
                Get in touch
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-navy-950 py-14 text-white">
        <div className="container-page grid grid-cols-2 gap-6 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.06}>
              <div className="text-center">
                <div className="font-display text-3xl font-extrabold text-gold-400 sm:text-4xl">
                  {s.value}
                </div>
                <div className="mt-1 text-sm font-semibold text-white">
                  {s.label}
                </div>
                <div className="text-xs text-navy-300">{s.sub}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Journey */}
      <section className="section">
        <div className="container-page">
          <SectionHeading
            eyebrow="Our journey"
            title="From one route to the whole campus"
            intro="The UTS story, in a few steps."
          />
          <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_1.1fr]">
            <div className="relative border-l-2 border-navy-100 pl-8">
              {journey.map((j, i) => (
                <Reveal key={j.year} delay={i * 0.05}>
                  <div className="relative pb-9 last:pb-0">
                    <span className="absolute -left-[41px] grid h-6 w-6 place-items-center rounded-full bg-navy-950 text-[10px] font-bold text-gold-400">
                      {i + 1}
                    </span>
                    <h3 className="font-display text-lg font-bold text-navy-900">
                      {j.year}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-navy-600">
                      {j.text}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>

            <div className="grid gap-5 sm:grid-cols-1">
              {values.map((v, i) => (
                <Reveal key={v.title} delay={i * 0.08}>
                  <div className="flex gap-4 rounded-2xl border border-navy-100 bg-white p-6 shadow-card">
                    <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-navy-50 text-navy-800">
                      <v.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-bold text-navy-900">{v.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-navy-600">
                        {v.desc}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
