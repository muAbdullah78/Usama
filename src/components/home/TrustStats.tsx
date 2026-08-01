import { stats } from "@/data/content";
import { Reveal } from "@/components/ui/Reveal";

export function TrustStats() {
  return (
    <section className="border-b border-navy-100 bg-navy-50/60">
      <div className="container-page grid grid-cols-2 gap-6 py-10 sm:py-12 lg:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.06}>
            <div className="text-center lg:text-left">
              <div className="font-display text-3xl font-extrabold text-navy-900 sm:text-4xl">
                {s.value}
              </div>
              <div className="mt-1 text-sm font-semibold text-navy-800">
                {s.label}
              </div>
              <div className="text-xs text-navy-500">{s.sub}</div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
