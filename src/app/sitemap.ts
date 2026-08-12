import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { publishedInstitutions } from "@/data/institutions";
import { publishedServices } from "@/data/services";
import { rentalVehicles } from "@/data/vehicles";

/**
 * The sitemap is GENERATED FROM THE DATA, not hand-written.
 *
 * That means adding a vehicle, an institution or a service automatically
 * adds it to the sitemap — a new page can never be left unindexed.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const base = site.url.replace(/\/$/, "");

  const staticPages: { path: string; priority: number; freq: MetadataRoute.Sitemap[number]["changeFrequency"] }[] = [
    { path: "/", priority: 1, freq: "weekly" },
    { path: "/pick-and-drop", priority: 0.9, freq: "monthly" },
    { path: "/rent-a-car", priority: 0.9, freq: "weekly" },
    { path: "/services", priority: 0.8, freq: "monthly" },
    { path: "/fleet", priority: 0.8, freq: "monthly" },
    { path: "/trips", priority: 0.7, freq: "monthly" },
    { path: "/routes", priority: 0.7, freq: "monthly" },
    { path: "/about", priority: 0.6, freq: "yearly" },
    { path: "/safety", priority: 0.6, freq: "yearly" },
    { path: "/contact", priority: 0.7, freq: "yearly" },
  ];

  return [
    ...staticPages.map((p) => ({
      url: `${base}${p.path}`,
      lastModified: now,
      changeFrequency: p.freq,
      priority: p.priority,
    })),

    ...publishedInstitutions.map((i) => ({
      url: `${base}/pick-and-drop/${i.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      // The flagship account ranks above the rest.
      priority: i.flagship ? 0.9 : 0.7,
    })),

    ...rentalVehicles.map((v) => ({
      url: `${base}/rent-a-car/${v.slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),

    ...publishedServices.map((s) => ({
      url: `${base}/services/${s.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
