import { ArrowRight, LogIn, QrCode } from "lucide-react";
import { site } from "@/data/site";
import { portalSteps } from "@/data/content";
import { SectionHeading } from "./ui/SectionHeading";
import { Reveal } from "./ui/Reveal";

export function PortalSteps({ withHeading = true }: { withHeading?: boolean }) {
  return (
    <section className="section">
      <div className="container-page">
        {withHeading && (
          <SectionHeading
            eyebrow="Already a UTS student?"
            title="Confirm your fee in 3 simple steps"
            intro="Fee confirmation is fully online through the UTS Student Portal. Log in, upload your payment, and download your ride QR code."
          />
        )}

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {portalSteps.map((s, i) => (
            <Reveal key={s.step} delay={i * 0.08}>
              <div className="relative h-full rounded-2xl border border-navy-100 bg-white p-7 shadow-card">
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-navy-950 font-display text-lg font-extrabold text-gold-400">
                    {s.step}
                  </span>
                  {i === 2 && <QrCode className="h-6 w-6 text-gold-600" />}
                </div>
                <h3 className="mt-5 text-lg font-bold text-navy-900">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-600">
                  {s.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-8 flex flex-col items-start justify-between gap-5 rounded-2xl border border-gold-500/30 bg-gold-500/[0.07] p-6 sm:flex-row sm:items-center">
            <p className="text-sm text-navy-700">
              <span className="font-semibold text-navy-900">Important:</span>{" "}
              your fee is considered unpaid until you submit the confirmation on
              the portal.
            </p>
            <a
              href={site.portal.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold shrink-0"
            >
              <LogIn className="h-4 w-4" />
              Open Student Portal
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
