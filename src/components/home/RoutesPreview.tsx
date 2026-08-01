import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { routeGroups } from "@/data/routes";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function RoutesPreview() {
  return (
    <section className="section">
      <div className="container-page">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Route network"
            title="Seven groups, the whole twin cities"
            intro="Find your area below, then open the Routes page to search your exact stop and see every group in detail."
          />
          <Reveal>
            <Link href="/routes" className="btn-navy shrink-0">
              View all routes
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {routeGroups.map((g, i) => (
            <Reveal key={g.id} delay={(i % 3) * 0.06}>
              <Link
                href={`/routes#group-${g.id}`}
                className="group flex h-full flex-col rounded-2xl border border-navy-100 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-navy-200 hover:shadow-card"
              >
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-navy-950 text-lg font-extrabold text-gold-400">
                    {g.id}
                  </span>
                  <div>
                    <h3 className="font-bold leading-tight text-navy-900">
                      {g.name}
                    </h3>
                    <span className="inline-flex items-center gap-1 text-xs text-navy-500">
                      <MapPin className="h-3 w-3" />
                      {g.region}
                    </span>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-navy-600">
                  {g.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {g.landmarks.slice(0, 3).map((l) => (
                    <span
                      key={l}
                      className="rounded-full bg-navy-50 px-2.5 py-1 text-xs font-medium text-navy-700"
                    >
                      {l}
                    </span>
                  ))}
                  <span className="rounded-full bg-gold-500/10 px-2.5 py-1 text-xs font-medium text-gold-700">
                    +{g.stops.length} stops
                  </span>
                </div>

                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900">
                  View stops
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
