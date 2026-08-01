import { Star, CheckCircle2 } from "lucide-react";
import {
  testimonials,
  hasRealTestimonials,
  studentValues,
} from "@/data/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function Testimonials() {
  const showReal = hasRealTestimonials && testimonials.length > 0;

  return (
    <section className="section">
      <div className="container-page">
        {showReal ? (
          <>
            <SectionHeading
              eyebrow="Student voices"
              title="Loved by students & parents alike"
              intro="Real people, real commutes. Here's what the UTS community says about riding with us."
              align="center"
            />
            <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-3">
              {testimonials.map((t, i) => (
                <Reveal key={i} delay={i * 0.08}>
                  <figure className="flex h-full flex-col rounded-2xl border border-navy-100 bg-white p-7 shadow-card">
                    <div className="flex gap-0.5 text-gold-500">
                      {Array.from({ length: 5 }).map((_, s) => (
                        <Star key={s} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-navy-700">
                      &ldquo;{t.quote}&rdquo;
                    </blockquote>
                    <figcaption className="mt-6 border-t border-navy-100 pt-4">
                      <p className="font-semibold text-navy-900">{t.name}</p>
                      <p className="text-xs text-navy-500">{t.detail}</p>
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </>
        ) : (
          <>
            <SectionHeading
              eyebrow="Why students stay"
              title="What students value about UTS"
              intro="The things students tell us matter most about riding with UTS, every single day."
              align="center"
            />
            <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-3">
              {studentValues.map((v, i) => (
                <Reveal key={v.title} delay={i * 0.08}>
                  <div className="flex h-full flex-col rounded-2xl border border-navy-100 bg-white p-7 shadow-card">
                    <CheckCircle2 className="h-8 w-8 text-gold-500" />
                    <h3 className="mt-4 text-lg font-bold text-navy-900">
                      {v.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-navy-600">
                      {v.desc}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
