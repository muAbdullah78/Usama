import { Reveal } from "./Reveal";

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  light = false,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  align?: "left" | "center";
  light?: boolean;
}) {
  const alignment = align === "center" ? "text-center mx-auto" : "text-left";
  return (
    <div className={`max-w-2xl ${alignment}`}>
      {eyebrow && (
        <Reveal>
          <span
            className={`eyebrow ${
              light ? "border-gold-400/30 bg-gold-400/10 text-gold-300" : ""
            }`}
          >
            {eyebrow}
          </span>
        </Reveal>
      )}
      <Reveal delay={0.05}>
        <h2
          className={`heading-2 mt-4 ${light ? "text-white" : "text-navy-900"}`}
        >
          {title}
        </h2>
      </Reveal>
      {intro && (
        <Reveal delay={0.1}>
          <p
            className={`mt-4 text-base leading-relaxed sm:text-lg ${
              light ? "text-navy-100/80" : "text-navy-600"
            }`}
          >
            {intro}
          </p>
        </Reveal>
      )}
    </div>
  );
}
