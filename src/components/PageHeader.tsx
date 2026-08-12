import type { ReactNode } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

/**
 * PageHeader — the light page-opening band.
 *
 * Deliberately LIGHT (navy-50 → white): the client requires a light site,
 * and the footer is the one dark region on every page.
 */
export function PageHeader({
  eyebrow,
  title,
  subtitle,
  breadcrumbs,
  children,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  breadcrumbs?: { href: string; label: string }[];
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-grey-200 bg-gradient-to-b from-navy-50 to-white">
      {/* Soft gold bloom — decorative only. */}
      <div
        className="pointer-events-none absolute -right-24 -top-28 h-72 w-72 rounded-full bg-gold-200/40 blur-3xl"
        aria-hidden
      />
      <div className="container-page relative py-12 sm:py-16 lg:py-20">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="flex flex-wrap items-center gap-1 text-caption text-grey-500">
              {breadcrumbs.map((crumb, i) => (
                <li key={crumb.href} className="flex items-center gap-1">
                  {i > 0 && (
                    <ChevronRight className="h-3.5 w-3.5 text-grey-400" aria-hidden />
                  )}
                  <Link
                    href={crumb.href}
                    className="rounded transition-colors hover:text-navy-700"
                  >
                    {crumb.label}
                  </Link>
                </li>
              ))}
            </ol>
          </nav>
        )}

        <span className="eyebrow animate-fade-up">{eyebrow}</span>

        <h1
          className="animate-fade-up mt-4 max-w-4xl text-display-2 text-navy-900"
          style={{ animationDelay: "0.06s" }}
        >
          {title}
        </h1>

        {subtitle && (
          <p
            className="animate-fade-up mt-5 max-w-2xl text-body-lg text-grey-600"
            style={{ animationDelay: "0.12s" }}
          >
            {subtitle}
          </p>
        )}

        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}
