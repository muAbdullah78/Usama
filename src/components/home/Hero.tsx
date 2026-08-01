import Link from "next/link";
import { ArrowRight, MapPin, ShieldCheck, Star } from "lucide-react";
import { site, waLink } from "@/data/site";
import { routeGroups } from "@/data/routes";
import { WhatsAppIcon } from "@/components/icons";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy-950 text-white">
      {/* background layers */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "46px 46px",
        }}
        aria-hidden
      />
      <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-navy-500/30 blur-3xl" />
      <div className="pointer-events-none absolute -right-16 bottom-0 h-80 w-80 rounded-full bg-gold-500/15 blur-3xl" />

      <div className="container-page relative grid items-center gap-14 py-20 lg:grid-cols-[1.05fr_0.95fr] lg:py-28">
        {/* Left: copy */}
        <div>
          <span
            className="eyebrow animate-fade-up border-gold-400/30 bg-gold-400/10 text-gold-300"
            style={{ animationDelay: "0.05s" }}
          >
            <Star className="h-3.5 w-3.5" />
            Official CUST Transport Partner
          </span>

          <h1
            className="animate-fade-up mt-6 font-display text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl md:text-6xl"
            style={{ animationDelay: "0.12s" }}
          >
            {site.heroHeadline}
          </h1>

          <p
            className="animate-fade-up mt-6 max-w-xl text-base leading-relaxed text-navy-200 sm:text-lg"
            style={{ animationDelay: "0.2s" }}
          >
            {site.heroSub}
          </p>

          <div
            className="animate-fade-up mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
            style={{ animationDelay: "0.28s" }}
          >
            <Link href="/routes" className="btn-gold">
              Find your route
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={waLink(
                "Assalam-o-Alaikum UTS! I'm a CUST student and want to join the transport service."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost-light"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Chat on WhatsApp
            </a>
          </div>

          {/* trust chips */}
          <div
            className="animate-fade-up mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-navy-300"
            style={{ animationDelay: "0.36s" }}
          >
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 text-gold-400" />
              Islamabad &amp; Rawalpindi
            </span>
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-gold-400" />
              Safe &amp; on-time
            </span>
            <span className="inline-flex items-center gap-2">
              <Star className="h-4 w-4 text-gold-400" />
              Since {site.foundedYear}
            </span>
          </div>
        </div>

        {/* Right: route board card */}
        <div
          className="animate-fade-up relative"
          style={{ animationDelay: "0.32s" }}
        >
          <div className="relative rounded-3xl border border-white/10 bg-white/[0.06] p-6 shadow-2xl backdrop-blur-md sm:p-7">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-gold-400">
                  Route network
                </p>
                <p className="mt-1 font-display text-lg font-bold text-white">
                  7 groups · twin cities
                </p>
              </div>
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gold-500/15 text-gold-300">
                <MapPin className="h-6 w-6" />
              </div>
            </div>

            {/* route line motif */}
            <svg
              viewBox="0 0 320 40"
              className="mt-5 h-10 w-full"
              aria-hidden
            >
              <line
                x1="8"
                y1="20"
                x2="312"
                y2="20"
                stroke="rgba(255,255,255,0.18)"
                strokeWidth="2"
              />
              <line
                x1="8"
                y1="20"
                x2="312"
                y2="20"
                stroke="#e2b840"
                strokeWidth="2"
                className="route-dash"
              />
              {[8, 88, 168, 248, 312].map((x) => (
                <circle key={x} cx={x} cy="20" r="5" fill="#e2b840" />
              ))}
            </svg>

            <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {routeGroups.slice(0, 6).map((g) => (
                <Link
                  key={g.id}
                  href={`/routes#group-${g.id}`}
                  className="group flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5 transition-colors hover:border-gold-400/40 hover:bg-white/[0.08]"
                >
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-gold-500 text-sm font-extrabold text-navy-950">
                    {g.id}
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-semibold text-white">
                      {g.name}
                    </span>
                    <span className="block truncate text-xs text-navy-300">
                      {g.region}
                    </span>
                  </span>
                </Link>
              ))}
            </div>

            <Link
              href="/routes"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-300 hover:text-gold-200"
            >
              See all stops &amp; groups
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
