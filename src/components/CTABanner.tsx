import { Phone } from "lucide-react";
import { site, waLink, telLink } from "@/data/site";
import { WhatsAppIcon } from "./icons";
import { Reveal } from "./ui/Reveal";

export function CTABanner({
  title = "Ready to ride with UTS?",
  subtitle = "Message us on WhatsApp and we'll help you find your route, plan a trip, or book a vehicle — usually within minutes.",
  whatsappMessage = "Assalam-o-Alaikum UTS! I'd like to get started.",
}: {
  title?: string;
  subtitle?: string;
  whatsappMessage?: string;
}) {
  return (
    <section className="section">
      <div className="container-page">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-navy-950 px-6 py-14 sm:px-14 sm:py-16">
            <div
              className="pointer-events-none absolute inset-0 opacity-[0.16]"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.5) 1px, transparent 1px)",
                backgroundSize: "40px 40px",
              }}
              aria-hidden
            />
            <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-gold-500/20 blur-3xl" />
            <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-xl">
                <h2 className="text-3xl font-bold text-white sm:text-4xl">
                  {title}
                </h2>
                <p className="mt-4 text-navy-200">{subtitle}</p>
              </div>
              <div className="flex w-full flex-col gap-3 sm:flex-row lg:w-auto">
                <a
                  href={waLink(whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn bg-[#25D366] text-white hover:brightness-105"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  WhatsApp us
                </a>
                <a href={telLink} className="btn-gold">
                  <Phone className="h-5 w-5" />
                  {site.contact.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
