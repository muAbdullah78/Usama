import Link from "next/link";
import { ArrowRight, Bus, Mountain, CarFront } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const services = [
  {
    icon: Bus,
    kicker: "Our first priority",
    title: "University Pick & Drop",
    desc: "Daily, reliable transport for CUST students across Islamabad and Rawalpindi — seven route groups covering the whole twin-city region.",
    points: ["Safe, professional drivers", "On-time every day", "Simple monthly fee"],
    href: "/routes",
    cta: "Find your route",
    featured: true,
  },
  {
    icon: Mountain,
    kicker: "Every semester",
    title: "Trips & Tours",
    desc: "Student trips to Pakistan's northern areas at prices adjusted for students — plus custom family and corporate tours.",
    points: ["Hunza, Skardu, Naran & more", "Student-friendly pricing", "Fully organised"],
    href: "/trips",
    cta: "Explore trips",
    featured: false,
  },
  {
    icon: CarFront,
    kicker: "Private hire",
    title: "Rent a Car",
    desc: "Coasters, Grand Cabins, Hiace vans and Karvaans with professional drivers — for events, weddings and group travel.",
    points: ["7 to 30 seaters", "With driver", "24/7 service"],
    href: "/rent-a-car",
    cta: "See the fleet",
    featured: false,
  },
];

export function ServicePillars() {
  return (
    <section className="section">
      <div className="container-page">
        <SectionHeading
          eyebrow="What we do"
          title="Three ways UTS gets you moving"
          intro="Everything runs on the same promise — safe, reliable, reasonably priced transport, driven by people who care."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08}>
              <article
                className={`group flex h-full flex-col rounded-3xl border p-7 transition-all duration-300 hover:-translate-y-1 ${
                  s.featured
                    ? "border-transparent bg-navy-950 text-white shadow-soft"
                    : "border-navy-100 bg-white text-navy-900 shadow-card hover:border-navy-200"
                }`}
              >
                <div
                  className={`grid h-14 w-14 place-items-center rounded-2xl ${
                    s.featured
                      ? "bg-gold-500 text-navy-950"
                      : "bg-navy-50 text-navy-800"
                  }`}
                >
                  <s.icon className="h-7 w-7" />
                </div>

                <p
                  className={`mt-6 text-xs font-semibold uppercase tracking-widest ${
                    s.featured ? "text-gold-400" : "text-gold-700"
                  }`}
                >
                  {s.kicker}
                </p>
                <h3 className="mt-2 text-2xl font-bold">{s.title}</h3>
                <p
                  className={`mt-3 text-sm leading-relaxed ${
                    s.featured ? "text-navy-200" : "text-navy-600"
                  }`}
                >
                  {s.desc}
                </p>

                <ul className="mt-5 space-y-2 text-sm">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-center gap-2.5">
                      <span
                        className={`grid h-5 w-5 place-items-center rounded-full text-[10px] ${
                          s.featured
                            ? "bg-gold-500/20 text-gold-300"
                            : "bg-navy-100 text-navy-700"
                        }`}
                      >
                        ✓
                      </span>
                      <span
                        className={s.featured ? "text-navy-100" : "text-navy-700"}
                      >
                        {p}
                      </span>
                    </li>
                  ))}
                </ul>

                <Link
                  href={s.href}
                  className={`mt-7 inline-flex items-center gap-1.5 text-sm font-semibold ${
                    s.featured
                      ? "text-gold-300 hover:text-gold-200"
                      : "text-navy-900 hover:text-navy-700"
                  }`}
                >
                  {s.cta}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
