import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Users,
  ShieldCheck,
  Clock,
  UserCheck,
  Bus,
  Wallet,
  Headset,
  MapPin,
} from "lucide-react";
import { CTABanner } from "@/components/CTABanner";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { DynamicIcon } from "@/components/ui/DynamicIcon";
import { VehicleCard } from "@/components/vehicles/VehicleCard";
import { WhatsAppIcon } from "@/components/icons";
import { site, waLink } from "@/data/site";
import { vehicles, rentalVehicles } from "@/data/vehicles";
import {
  publishedInstitutions,
  flagshipInstitution,
  displayName,
} from "@/data/institutions";
import { publishedServices, serviceGroups } from "@/data/services";
import { tripDestinations } from "@/data/trips";
import { totalStops } from "@/data/routes";

const WHY_UTS = [
  {
    icon: ShieldCheck,
    title: "Safety first",
    body: "Verified drivers, seat belts, first-aid and a fire extinguisher in every vehicle.",
  },
  {
    icon: Clock,
    title: "On time, every time",
    body: "Punctuality is the whole product. Routes are planned and monitored around your timings.",
  },
  {
    icon: UserCheck,
    title: "Experienced drivers",
    body: "Background-verified, licensed and trained — and they know every stop on the route.",
  },
  {
    icon: Bus,
    title: "Modern, clean fleet",
    body: "Air-conditioned, regularly inspected and cleaned. GPS tracked on every route.",
  },
  {
    icon: Wallet,
    title: "Transparent pricing",
    body: "Published rental rates and clear monthly fares. No hidden charges.",
  },
  {
    icon: Headset,
    title: "24/7 support",
    body: "Call or WhatsApp any time — someone answers, including on night shifts.",
  },
];

export default function HomePage() {
  const flagship = flagshipInstitution;
  const otherInstitutions = publishedInstitutions.filter(
    (i) => i.slug !== flagship?.slug,
  );
  const spotlight = rentalVehicles.slice(0, 3);
  const trips = tripDestinations.slice(0, 3);

  const heroMessage =
    "Assalam-o-Alaikum UTS! I'd like to know more about your transport services.";

  return (
    <>
      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden border-b border-grey-200 bg-gradient-to-b from-navy-50 via-white to-white">
        <div
          className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-gold-200/40 blur-3xl"
          aria-hidden
        />
        <div className="container-page relative py-12 sm:py-16 lg:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <div>
              <span className="eyebrow animate-fade-up">{site.strapline}</span>

              <h1
                className="animate-fade-up mt-5 text-display-1 text-navy-900"
                style={{ animationDelay: "0.06s" }}
              >
                {site.heroHeadline}
              </h1>

              <p
                className="animate-fade-up mt-5 max-w-xl text-body-lg text-grey-600"
                style={{ animationDelay: "0.12s" }}
              >
                {site.heroSub}
              </p>

              <div
                className="animate-fade-up mt-8 flex flex-wrap gap-3"
                style={{ animationDelay: "0.18s" }}
              >
                <a
                  href={waLink(heroMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  Get a quote
                </a>
                <Link href="/rent-a-car" className="btn-outline">
                  See rent-a-car rates
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </div>

              {/* Trust strip */}
              <dl className="mt-10 grid max-w-lg grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4">
                {[
                  { v: `${site.stats.yearsExperience}+`, l: "Years experience" },
                  { v: site.stats.satisfiedCustomers, l: "Satisfied customers" },
                  { v: `${totalStops}+`, l: "Route stops" },
                  { v: "24/7", l: "Support" },
                ].map((s) => (
                  <div key={s.l}>
                    <dt className="sr-only">{s.l}</dt>
                    <dd>
                      <span className="block text-heading-2 font-extrabold text-navy-900">
                        {s.v}
                      </span>
                      <span className="mt-0.5 block text-caption text-grey-500">
                        {s.l}
                      </span>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="relative">
              <PhotoFrame
                src={site.images.heroFleet}
                alt="The UTS fleet lined up and ready for the morning routes"
                className="aspect-[4/3] w-full sm:aspect-[16/10]"
                rounded="rounded-panel"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
                label="Fleet photo coming soon"
              />
              {flagship?.officialPartner && (
                <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-gold-600/35 bg-white px-4 py-2 shadow-card">
                  <BadgeCheck className="h-5 w-5 text-gold-700" aria-hidden />
                  <span className="text-body-sm font-semibold text-navy-800">
                    Official transport partner of {flagship.shortName}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ================= VEHICLE TYPE TILES ================= */}
      <section className="section-tight border-b border-grey-200">
        <div className="container-page">
          <h2 className="text-center text-heading-2 text-navy-900">
            What kind of vehicle do you need?
          </h2>

          {/* Scrolls inside itself on mobile — never the page. */}
          <div className="table-scroll no-scrollbar mt-6">
            <ul className="flex min-w-max gap-3 sm:min-w-0 sm:grid sm:grid-cols-3 lg:grid-cols-5">
              {vehicles.map((v) => (
                <li key={v.slug} className="w-40 shrink-0 sm:w-auto">
                  <Link
                    href={`/rent-a-car/${v.slug}`}
                    className="card-hover flex h-full flex-col items-center gap-2 p-4 text-center"
                  >
                    <Bus className="h-7 w-7 text-navy-700" aria-hidden />
                    <span className="text-body-sm font-bold text-navy-900">
                      {v.shortName}
                    </span>
                    <span className="inline-flex items-center gap-1 text-caption text-grey-500">
                      <Users className="h-3.5 w-3.5" aria-hidden />
                      {v.seats}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ================= PICK & DROP ================= */}
      <section className="section">
        <div className="container-page">
          <SectionHeading
            eyebrow="Pick & Drop"
            title="Daily transport for universities, offices and academies"
            intro="Our biggest business. Every working day we carry thousands of students and staff across Islamabad and Rawalpindi."
          />

          {flagship && (
            <Reveal>
              <div className="mt-10 overflow-hidden rounded-panel border border-grey-200 bg-white shadow-card">
                <div className="grid lg:grid-cols-[1fr_1.1fr]">
                  <PhotoFrame
                    src={flagship.image}
                    alt={displayName(flagship)}
                    className="aspect-[16/10] w-full lg:aspect-auto lg:h-full lg:min-h-[19rem]"
                    rounded="rounded-none"
                    sizes="(max-width: 1024px) 100vw, 45vw"
                  />
                  <div className="p-6 sm:p-8">
                    {flagship.officialPartner && (
                      <span className="pill-gold">
                        <BadgeCheck className="h-4 w-4" aria-hidden />
                        Official Transport Partner
                      </span>
                    )}
                    <h3 className="mt-4 text-heading-1 text-navy-900">
                      {displayName(flagship)}
                    </h3>
                    <p className="mt-3 text-body text-grey-600">
                      {flagship.tagline} We run the widest route network of any
                      transport provider on campus — {totalStops}+ stops across
                      Islamabad, Rawalpindi and Wah Cantt.
                    </p>
                    <div className="mt-6 flex flex-wrap gap-3">
                      <Link
                        href={`/pick-and-drop/${flagship.slug}`}
                        className="btn-navy"
                      >
                        CUST transport &amp; routes
                        <ArrowRight className="h-4 w-4" aria-hidden />
                      </Link>
                      <Link href="/routes" className="btn-outline">
                        Find your stop
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          )}

          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {otherInstitutions.map((inst, i) => (
              <Reveal key={inst.slug} delay={i * 0.05} as="li" className="h-full">
                <Link
                  href={`/pick-and-drop/${inst.slug}`}
                  className="card-hover flex h-full flex-col p-5"
                >
                  <span className="text-eyebrow uppercase text-gold-700">
                    {inst.type}
                  </span>
                  <span className="mt-2 text-heading-3 text-navy-900">
                    {displayName(inst)}
                  </span>
                  <span className="mt-1 inline-flex items-start gap-1.5 text-caption text-grey-500">
                    <MapPin
                      className="mt-0.5 h-3.5 w-3.5 shrink-0"
                      aria-hidden
                    />
                    {inst.location}
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>

          <div className="mt-8">
            <Link href="/pick-and-drop" className="btn-outline">
              All pick &amp; drop services
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      {/* ================= SERVICES ================= */}
      <section className="section band-subtle">
        <div className="container-page">
          <SectionHeading
            eyebrow="Our services"
            title="Everything we move"
            intro="From daily student routes to wedding fleets — one operator, one point of contact."
          />

          <div className="mt-10 space-y-10">
            {serviceGroups.map((group) => {
              const inGroup = publishedServices.filter(
                (s) => s.group === group.id,
              );
              if (inGroup.length === 0) return null;
              return (
                <div key={group.id}>
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h3 className="text-heading-2 text-navy-900">
                      {group.title}
                    </h3>
                    <p className="text-body-sm text-grey-500">{group.blurb}</p>
                  </div>

                  <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {inGroup.map((s, i) => (
                      <Reveal
                        key={s.slug}
                        delay={i * 0.04}
                        as="li"
                        className="h-full"
                      >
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
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= RENT A CAR SPOTLIGHT ================= */}
      <section className="section">
        <div className="container-page">
          <SectionHeading
            eyebrow="Rent a car"
            title="Rent a vehicle, with a driver, by the day"
            intro="Driver included · Fuel not included · Charged per day · Book 24/7 on WhatsApp."
          />

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {spotlight.map((v, i) => (
              <Reveal key={v.slug} delay={i * 0.05} className="h-full">
                <VehicleCard vehicle={v} showFeatures={false} />
              </Reveal>
            ))}
          </div>

          <div className="mt-8">
            <Link href="/rent-a-car" className="btn-navy">
              See all vehicles &amp; rates
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      {/* ================= WHY UTS ================= */}
      <section className="section band-navy-soft">
        <div className="container-page">
          <SectionHeading
            eyebrow="Why UTS"
            title="Why organisations and families stay with us"
            align="center"
          />

          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_UTS.map((w, i) => (
              <Reveal key={w.title} delay={i * 0.05} as="li" className="h-full">
                <div className="card h-full p-6">
                  <span className="icon-tile-gold">
                    <w.icon className="h-6 w-6" aria-hidden />
                  </span>
                  <h3 className="mt-4 text-heading-3 text-navy-900">
                    {w.title}
                  </h3>
                  <p className="mt-2 text-body-sm text-grey-600">{w.body}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ================= TRIPS ================= */}
      {trips.length > 0 && (
        <section className="section">
          <div className="container-page">
            <SectionHeading
              eyebrow="Trips & tours"
              title="Northern areas, family trips and corporate tours"
              intro="Drivers who have done the route before, in vehicles rated for mountain roads."
            />

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {trips.map((t, i) => (
                <Reveal key={t.name} delay={i * 0.05} className="h-full">
                  <article className="card-hover flex h-full flex-col overflow-hidden">
                    <PhotoFrame
                      src={t.image}
                      alt={t.name}
                      className="aspect-[16/10] w-full"
                      rounded="rounded-none"
                      sizes="(max-width: 640px) 100vw, 33vw"
                    />
                    <div className="flex flex-1 flex-col p-5">
                      <p className="text-eyebrow uppercase text-gold-700">
                        {t.region}
                      </p>
                      <h3 className="mt-1.5 text-heading-3 text-navy-900">
                        {t.name}
                      </h3>
                      <p className="mt-2 text-body-sm text-grey-600">
                        {t.blurb}
                      </p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>

            <div className="mt-8">
              <Link href="/trips" className="btn-outline">
                All trips &amp; tours
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* ================= FOUNDER ================= */}
      <section className="section band-subtle">
        <div className="container-page">
          <div className="grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <PhotoFrame
              src={site.images.founder}
              alt={`${site.founder.name}, ${site.founder.role} of UTS`}
              className="aspect-[4/5] w-full max-w-sm"
              rounded="rounded-panel"
              sizes="(max-width: 1024px) 100vw, 33vw"
              label="Photo coming soon"
            />

            <div>
              <span className="eyebrow">Our founder</span>
              <h2 className="mt-4 text-heading-1 text-navy-900">
                {site.founder.name}
              </h2>
              <p className="mt-1 text-body-sm font-semibold text-grey-500">
                {site.founder.role} · {site.founder.alma}
              </p>
              <p className="mt-5 text-body text-grey-600">
                {site.founder.story}
              </p>
              <blockquote className="mt-6 border-l-2 border-gold-500 pl-5">
                <p className="text-body-lg font-medium italic text-navy-800">
                  &ldquo;{site.founder.quote}&rdquo;
                </p>
              </blockquote>
              <div className="mt-7">
                <Link href="/about" className="btn-outline">
                  More about UTS
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTABanner
        title="Tell us what you need moving."
        subtitle="Students, staff, a wedding fleet or a trip to the north — send us a message and we'll come back with a plan and a price."
        whatsappMessage={heroMessage}
      />
    </>
  );
}
