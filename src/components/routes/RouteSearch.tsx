"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, MapPin, X } from "lucide-react";
import { routeGroups, type Region, type RouteGroup } from "@/data/routes";
import { waLink } from "@/data/site";
import { WhatsAppIcon } from "@/components/icons";

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");

const regionFilters: Array<"All" | Region> = [
  "All",
  "Islamabad",
  "Rawalpindi",
  "Wah Cantt & Taxila",
];

export function RouteSearch() {
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState<"All" | Region>("All");
  const q = norm(query);

  const regionGroups = useMemo(
    () => routeGroups.filter((g) => region === "All" || g.region === region),
    [region]
  );

  const matches = useMemo(() => {
    if (!q) return [] as Array<{ group: RouteGroup; stop: string }>;
    const out: Array<{ group: RouteGroup; stop: string }> = [];
    for (const g of regionGroups) {
      for (const stop of g.stops) {
        if (norm(stop).includes(q)) out.push({ group: g, stop });
      }
    }
    return out;
  }, [q, regionGroups]);

  const visibleGroups = q
    ? regionGroups.filter((g) => g.stops.some((s) => norm(s).includes(q)))
    : regionGroups;

  const matchedGroupIds = new Set(matches.map((m) => m.group.id));

  return (
    <div>
      {/* Search card (overlaps the header) */}
      <div className="container-page relative z-10 -mt-9 sm:-mt-11">
        <div className="rounded-2xl border border-navy-100 bg-white p-4 shadow-soft sm:p-5">
          <label htmlFor="stop-search" className="sr-only">
            Search your stop
          </label>
          <div className="flex items-center gap-3 rounded-xl border border-navy-100 bg-navy-50/50 px-4 py-3 focus-within:border-navy-300 focus-within:bg-white">
            <Search className="h-5 w-5 shrink-0 text-navy-400" />
            <input
              id="stop-search"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search your stop — e.g. Ghauri Town, F-10, Golra Mor…"
              className="w-full bg-transparent text-navy-900 placeholder:text-navy-400 focus:outline-none"
              autoComplete="off"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-navy-400 hover:bg-navy-100 hover:text-navy-700"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Region filters */}
          <div className="mt-4 flex flex-wrap gap-2">
            {regionFilters.map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRegion(r)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  region === r
                    ? "bg-navy-950 text-white"
                    : "bg-navy-50 text-navy-700 hover:bg-navy-100"
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Search results summary */}
      {q && (
        <div className="container-page mt-8" role="status" aria-live="polite">
          {matches.length > 0 ? (
            <div className="rounded-2xl border border-gold-500/30 bg-gold-500/[0.06] p-5">
              <p className="text-sm font-semibold text-navy-900">
                Found {matches.length} matching stop
                {matches.length > 1 ? "s" : ""} for &ldquo;{query}&rdquo;
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {matches.slice(0, 12).map((m, i) => (
                  <Link
                    key={`${m.group.id}-${m.stop}-${i}`}
                    href={`#group-${m.group.id}`}
                    className="inline-flex items-center gap-2 rounded-full border border-navy-100 bg-white px-3 py-2 text-sm text-navy-800 shadow-sm transition-colors hover:border-navy-300"
                  >
                    <span className="grid h-5 w-5 place-items-center rounded-md bg-navy-950 text-[11px] font-extrabold text-gold-400">
                      {m.group.id}
                    </span>
                    {m.stop}
                  </Link>
                ))}
                {matches.length > 12 && (
                  <span className="inline-flex items-center px-2 text-sm text-navy-500">
                    +{matches.length - 12} more below
                  </span>
                )}
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-navy-100 bg-navy-50/60 p-6 sm:flex-row sm:items-center">
              <div>
                <p className="font-semibold text-navy-900">
                  No stop matches &ldquo;{query}&rdquo; yet.
                </p>
                <p className="mt-1 text-sm text-navy-600">
                  New areas are added often — message us and we&rsquo;ll confirm
                  the nearest pickup for you.
                </p>
              </div>
              <a
                href={waLink(
                  `Hi UTS, is there a stop near "${query}"? I'm a CUST student looking for pick & drop.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Ask on WhatsApp
              </a>
            </div>
          )}
        </div>
      )}

      {/* Group cards */}
      <div className="container-page mt-10 space-y-6">
        {visibleGroups.map((g) => (
          <GroupCard key={g.id} group={g} q={q} highlighted={matchedGroupIds.has(g.id)} />
        ))}

        {!q && visibleGroups.length === 0 && (
          <p className="py-10 text-center text-navy-600">
            No route groups in this filter.
          </p>
        )}
      </div>
    </div>
  );
}

function GroupCard({
  group,
  q,
  highlighted,
}: {
  group: RouteGroup;
  q: string;
  highlighted: boolean;
}) {
  const [expanded, setExpanded] = useState(false);
  const LIMIT = 15;
  const showAll = !!q || expanded || group.stops.length <= LIMIT;
  const visibleStops = showAll ? group.stops : group.stops.slice(0, LIMIT);

  return (
    <article
      id={`group-${group.id}`}
      className={`scroll-mt-24 overflow-hidden rounded-3xl border bg-white shadow-card transition-shadow ${
        q && highlighted ? "border-gold-500/50 ring-1 ring-gold-500/30" : "border-navy-100"
      }`}
    >
      <div className="flex flex-col gap-4 border-b border-navy-100 bg-navy-50/40 p-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-4">
          <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-navy-950 font-display text-2xl font-extrabold text-gold-400">
            {group.id}
          </span>
          <div>
            <h2 className="font-display text-xl font-bold text-navy-900">
              Group {group.id} · {group.name}
            </h2>
            <span className="mt-1 inline-flex items-center gap-1.5 text-sm text-navy-500">
              <MapPin className="h-4 w-4" />
              {group.region}
            </span>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-navy-600">
              {group.summary}
            </p>
          </div>
        </div>
        <span className="shrink-0 self-start rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-navy-700 shadow-sm sm:self-center">
          {group.stops.length} stops
        </span>
      </div>

      <div className="p-6">
        <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-navy-400">
          All stops on this route
        </p>
        <div className="flex flex-wrap gap-2">
          {visibleStops.map((stop) => {
            const match = q && norm(stop).includes(q);
            return (
              <span
                key={stop}
                className={`rounded-lg px-3 py-1.5 text-sm transition-colors ${
                  match
                    ? "bg-gold-500 font-semibold text-navy-950"
                    : "bg-navy-50 text-navy-700"
                }`}
              >
                {stop}
              </span>
            );
          })}
        </div>
        {!q && group.stops.length > LIMIT && (
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-navy-100 px-4 py-2 text-sm font-semibold text-navy-800 transition-colors hover:bg-navy-50"
            aria-expanded={expanded}
          >
            {expanded ? "Show fewer" : `Show all ${group.stops.length} stops`}
          </button>
        )}
      </div>
    </article>
  );
}
