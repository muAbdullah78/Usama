import Link from "next/link";
import { ArrowRight, Mountain } from "lucide-react";
import { tripDestinations } from "@/data/trips";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { PhotoFrame } from "@/components/ui/PhotoFrame";

export function TripsPreview() {
  const featured = tripDestinations.slice(0, 3);
  return (
    <section className="section bg-navy-50/50">
      <div className="container-page">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Trips & Tours"
            title="Every semester, we head north"
            intro="UTS runs student trips to Pakistan's most beautiful places at prices adjusted so students can actually go. Custom and corporate tours too."
          />
          <Reveal>
            <Link href="/trips" className="btn-navy shrink-0">
              All destinations
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.08}>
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
  );
}
