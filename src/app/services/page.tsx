import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { CTABanner } from "@/components/CTABanner";
import { Reveal } from "@/components/ui/Reveal";
import { DynamicIcon } from "@/components/ui/DynamicIcon";
import { publishedServices, serviceGroups } from "@/data/services";

export const metadata: Metadata = {
  title: "Transport Services in Islamabad & Rawalpindi — University, Staff & Rental",
  description:
    "University, school, college, office, call centre and industrial staff transport, plus rent-a-car, tours and event transport across Islamabad and Rawalpindi. One operator, one point of contact.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our services"
        title="One transport partner for every requirement."
        subtitle="From a single daily student route to a full corporate staff contract or a wedding fleet — we plan it, run it and stay accountable for it."
        breadcrumbs={[
          { href: "/", label: "Home" },
          { href: "/services", label: "Services" },
        ]}
      />

      {serviceGroups.map((group, gi) => {
        const inGroup = publishedServices.filter((s) => s.group === group.id);
        if (inGroup.length === 0) return null;

        return (
          <section
            key={group.id}
            className={`section ${gi % 2 === 1 ? "band-subtle" : ""}`}
          >
            <div className="container-page">
              <div className="max-w-2xl">
                <span className="eyebrow">{group.title}</span>
                <h2 className="mt-4 text-heading-1 text-navy-900">
                  {group.blurb}
                </h2>
              </div>

              <ul className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {inGroup.map((s, i) => (
                  <Reveal key={s.slug} delay={i * 0.05} as="li" className="h-full">
                    <article className="card-hover flex h-full flex-col p-6">
                      <span className="icon-tile">
                        <DynamicIcon name={s.icon} className="h-6 w-6" />
                      </span>

                      <h3 className="mt-4 text-heading-3 text-navy-900">
                        <Link
                          href={`/services/${s.slug}`}
                          className="rounded transition-colors hover:text-navy-700"
                        >
                          {s.title}
                        </Link>
                      </h3>

                      <p className="mt-2 text-body-sm text-grey-600">
                        {s.cardDescription}
                      </p>

                      <Link
                        href={`/services/${s.slug}`}
                        className="mt-auto inline-flex items-center gap-1.5 pt-5 text-body-sm font-semibold text-navy-700 transition-colors hover:text-navy-900"
                        aria-label={`Learn more about ${s.title}`}
                      >
                        Learn more
                        <ArrowRight className="h-4 w-4" aria-hidden />
                      </Link>
                    </article>
                  </Reveal>
                ))}
              </ul>
            </div>
          </section>
        );
      })}

      <CTABanner
        title="Not sure which service you need?"
        subtitle="Tell us the problem — how many people, from where, at what time — and we'll tell you what it costs."
        whatsappMessage="Assalam-o-Alaikum UTS! I'd like to discuss a transport requirement."
      />
    </>
  );
}
