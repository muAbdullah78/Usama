import type { ReactNode } from "react";

export function PageHeader({
  eyebrow,
  title,
  subtitle,
  children,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-navy-950 text-white">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.13]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
        aria-hidden
      />
      <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-gold-500/15 blur-3xl" />
      <div className="container-page relative py-16 sm:py-20">
        <span className="animate-fade-up eyebrow border-gold-400/30 bg-gold-400/10 text-gold-300">
          {eyebrow}
        </span>
        <h1
          className="animate-fade-up mt-5 max-w-3xl font-display text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl"
          style={{ animationDelay: "0.08s" }}
        >
          {title}
        </h1>
        {subtitle && (
          <p
            className="animate-fade-up mt-5 max-w-2xl text-base leading-relaxed text-navy-200 sm:text-lg"
            style={{ animationDelay: "0.15s" }}
          >
            {subtitle}
          </p>
        )}
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}
