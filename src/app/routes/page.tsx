import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { RouteSearch } from "@/components/routes/RouteSearch";
import { CTABanner } from "@/components/CTABanner";
import { routeGroups, totalStops } from "@/data/routes";

const description =
  "Search your stop and find your UTS route group. Seven groups covering Islamabad, Rawalpindi, Wah Cantt and Taxila for CUST student pick & drop.";

export const metadata: Metadata = {
  title: "Routes & Stops — Islamabad & Rawalpindi Pick & Drop",
  description,
  alternates: { canonical: "/routes" },
  openGraph: {
    title: "UTS Routes & Stops — find your CUST pick & drop group",
    description,
    url: "/routes",
  },
  twitter: { title: "UTS Routes & Stops", description },
};

export default function RoutesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Route Network"
        title="Find your route in seconds"
        subtitle={`UTS runs ${routeGroups.length} route groups with ${totalStops}+ stops across the twin cities. Type your area below to see exactly which group picks you up.`}
      />

      <RouteSearch />

      <section className="section">
        <div className="container-page">
          <div className="rounded-2xl border border-navy-100 bg-navy-50/50 p-6 sm:p-8">
            <h2 className="text-xl font-bold text-navy-900">
              Not sure which stop is yours?
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-navy-600">
              Stops are grouped into fare bands (A–G) by area. Search for the
              nearest landmark to your home — a chowk, market, society or main
              road — and we&rsquo;ll show you the group. If you still can&rsquo;t
              find it, message us on WhatsApp and our team will confirm the
              closest pickup point. New areas are added regularly.
            </p>
          </div>
        </div>
      </section>

      <CTABanner
        title="Found your stop? Let's get you on board."
        subtitle="Message us on WhatsApp with your stop and we'll share timings, the current monthly fee and how to register."
        whatsappMessage="Hi UTS! I found my stop on the routes page and want to join the CUST pick & drop service."
      />
    </>
  );
}
