import Link from "next/link";
import { ArrowRight, Instagram, Quote } from "lucide-react";
import { site } from "@/data/site";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { Reveal } from "@/components/ui/Reveal";

export function FounderNote() {
  return (
    <section className="section bg-navy-950 text-white">
      <div className="container-page grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr]">
        <Reveal>
          <div className="relative">
            <PhotoFrame
              src={site.images.founder}
              alt={`${site.founder.name}, ${site.founder.role} of ${site.name}`}
              className="aspect-[4/5] w-full max-w-sm shadow-2xl lg:max-w-md"
              sizes="(max-width: 1024px) 90vw, 400px"
              rounded="rounded-3xl"
              label="Founder photo coming soon"
            />
            <div className="absolute -bottom-5 -right-3 hidden rounded-2xl border border-white/10 bg-white/[0.06] px-5 py-4 backdrop-blur sm:block">
              <p className="font-display text-lg font-bold text-white">
                {site.founder.name}
              </p>
              <p className="text-xs uppercase tracking-widest text-gold-400">
                {site.founder.role} · {site.founder.alma}
              </p>
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <span className="eyebrow border-gold-400/30 bg-gold-400/10 text-gold-300">
              The face behind UTS
            </span>
          </Reveal>
          <Reveal delay={0.06}>
            <Quote className="mt-6 h-10 w-10 text-gold-500" />
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-4 font-display text-2xl font-semibold leading-snug text-white sm:text-3xl">
              &ldquo;{site.founder.quote}&rdquo;
            </p>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 max-w-xl leading-relaxed text-navy-200">
              {site.founder.story}
            </p>
          </Reveal>
          <Reveal delay={0.22}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/about" className="btn-gold">
                Read our story
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={site.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost-light"
              >
                <Instagram className="h-4 w-4" />
                Follow UTS
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
