import { whyUs } from "@/data/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { DynamicIcon } from "@/components/ui/DynamicIcon";

export function WhyUs() {
  return (
    <section className="section bg-navy-50/50">
      <div className="container-page">
        <SectionHeading
          eyebrow="Why UTS"
          title="The transport students actually trust"
          intro="From a single student route to CUST's official transport partner — here's what keeps thousands of students riding with UTS."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {whyUs.map((f, i) => (
            <Reveal key={f.title} delay={(i % 3) * 0.07}>
              <div className="group h-full rounded-2xl border border-navy-100 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-card">
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-navy-900 text-gold-400 transition-colors group-hover:bg-navy-950">
                  <DynamicIcon name={f.icon} className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-lg font-bold text-navy-900">
                  {f.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-600">
                  {f.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
