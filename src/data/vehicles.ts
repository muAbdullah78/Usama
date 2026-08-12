/**
 * =====================================================================
 *  🚐  THE UTS FLEET & RENT-A-CAR CATALOGUE
 * ---------------------------------------------------------------------
 *  Each vehicle below appears on:  /fleet,  /rent-a-car,  and the homepage.
 *
 *  TO ADD A PHOTO:
 *    1. Put the photo in the folder  public/images/fleet/
 *       (name it in lowercase with dashes, e.g. toyota-coaster.jpg)
 *    2. Change   image: null
 *       to       image: "/images/fleet/toyota-coaster.jpg"
 *    Until then the site shows a clean branded placeholder — nothing breaks.
 *
 *  TO CHANGE A PRICE: prices are NOT in this file. They all live in
 *  pricing.ts so they're easy to find.
 *
 *  See CONTENT-GUIDE.md in the project root for full step-by-step help.
 * =====================================================================
 */

export interface Vehicle {
  /** Used in the page URL. Must match the key in pricing.ts. Don't change. */
  slug: string;
  name: string;
  /** Short label for tight spaces like chips and dropdowns. */
  shortName: string;
  /** e.g. "Luxury Coach" — shown as the small label above the name. */
  category: string;
  /** Headline seating, e.g. "30 Seater". */
  seats: string;
  /** One-line summary used on cards. */
  tagline: string;
  /** Longer description used on the vehicle's own page. */
  blurb: string;
  /** Bullet features shown on the card (keep to 3). */
  features: string[];
  /** What this vehicle is typically booked for. */
  bestFor: string[];
  /** null → shows a branded placeholder. See instructions above. */
  image: string | null;
  /** Extra photos for the vehicle's own page. Add as many as you like. */
  gallery: string[];
  /** Show this vehicle in the rent-a-car catalogue? */
  availableForRent: boolean;
  /** Show this vehicle on the /fleet page? */
  showInFleet: boolean;
}

export const vehicles: Vehicle[] = [
  {
    slug: "toyota-coaster",
    name: "Toyota Coaster",
    shortName: "Coaster",
    category: "Luxury Coach",
    seats: "30 Seater",
    tagline: "Our flagship coach for large groups and institutional routes.",
    blurb:
      "The Toyota Coaster is the backbone of our university and corporate routes — spacious, fully air-conditioned and built for long, comfortable journeys. It is the vehicle most of our institutional clients see every morning, and the one we recommend for any group of twenty or more.",
    features: ["Spacious & comfortable", "Air conditioned", "Ideal for universities & corporate"],
    bestFor: ["University & college routes", "Corporate group travel", "Wedding events", "Northern areas tours"],
    image: null, // e.g. "/images/fleet/toyota-coaster.jpg"
    gallery: [],
    availableForRent: true,
    showInFleet: true,
  },
  {
    slug: "toyota-grand-cabin",
    name: "Toyota Grand Cabin",
    shortName: "Grand Cabin",
    category: "Premium Van",
    seats: "12 / 14 / 16 Seater",
    tagline: "Premium comfort and extra leg space for executive travel.",
    blurb:
      "The Grand Cabin is our premium van — a high roof, generous leg room and reclining seats make it the natural choice for executive staff transport and family trips to the north. It rides noticeably better than a standard van on long motorway journeys.",
    features: ["Premium comfort", "Extra leg space", "Ideal for executive & staff transport"],
    bestFor: ["Executive staff transport", "Family trips to the north", "Group tours", "Airport transfers"],
    image: null, // e.g. "/images/fleet/toyota-grand-cabin.jpg"
    gallery: [],
    availableForRent: true,
    showInFleet: true,
  },
  {
    slug: "hiace-commuter",
    name: "Hiace Commuter",
    shortName: "Hiace",
    category: "Comfort Van",
    seats: "12 / 14 / 16 Seater",
    tagline: "A dependable all-rounder for city runs and highway trips alike.",
    blurb:
      "The Hiace is our most versatile vehicle. Air-conditioned, comfortable and easy to route through city traffic, it handles daily office pick & drop, call-centre shifts and out-of-city trips equally well — which is why it is the most requested van in our rental fleet.",
    features: ["Luxury & comfortable", "Air conditioned", "Smooth & safe journey"],
    bestFor: ["Office & call-centre staff", "City transfers", "Events & seminars", "Mid-size group tours"],
    image: null, // e.g. "/images/fleet/hiace-commuter.jpg"
    gallery: [],
    availableForRent: true,
    showInFleet: true,
  },
  {
    slug: "changan-karvaan",
    name: "Changan Karvaan",
    shortName: "Changan",
    category: "Compact Van",
    seats: "7 Seater",
    tagline: "Strong, reliable and economical for smaller groups.",
    blurb:
      "The Changan Karvaan is our economical option for small groups and residential pick & drop. It is nimble on tight colony roads, easy on fuel, and the sensible choice when you need seven seats rather than fourteen.",
    features: ["Strong & reliable", "Economical", "Ideal for residential pick & drop"],
    bestFor: ["Residential pick & drop", "Small families", "Airport runs", "Day trips"],
    image: null, // e.g. "/images/fleet/changan-karvaan.jpg"
    gallery: [],
    availableForRent: true,
    showInFleet: true,
  },
  {
    slug: "suzuki-every",
    name: "Suzuki Every",
    shortName: "Every",
    category: "Compact Van",
    seats: "6 / 7 Seater",
    tagline: "Compact, fuel efficient and perfect for short routes.",
    blurb:
      "The Suzuki Every is our most compact vehicle — fuel efficient and ideal for short residential routes and small pick & drop groups where a larger van would be impractical.",
    features: ["Compact & efficient", "Fuel efficient", "Perfect for short routes"],
    bestFor: ["Short residential routes", "Small groups", "School pick & drop"],
    image: null, // e.g. "/images/fleet/suzuki-every.jpg"
    gallery: [],
    availableForRent: true,
    showInFleet: true,
  },
];

/**
 * FLEET-WIDE FEATURES — shown on the /fleet page.
 * Straight from the corporate profile.
 */
export const fleetFeatures = [
  {
    title: "Regular Maintenance",
    description: "All vehicles are regularly inspected and maintained.",
    icon: "wrench",
  },
  {
    title: "Clean & Comfortable",
    description: "Neat, clean and spacious interiors for a comfortable ride.",
    icon: "sparkles",
  },
  {
    title: "Air Conditioned",
    description: "All vehicles are fully air conditioned for a pleasant journey.",
    icon: "snowflake",
  },
  {
    title: "GPS Tracking",
    description: "Live tracking ensures safety, monitoring and on-time service.",
    icon: "map-pin",
  },
  {
    title: "Safety Equipped",
    description: "Safety kit, fire extinguisher and first-aid available in every vehicle.",
    icon: "shield-check",
  },
  {
    title: "Experienced Drivers",
    description: "Well-trained, licensed and experienced drivers.",
    icon: "user-check",
  },
];

// ---------------------------------------------------------------------
//  Helpers — no need to edit below this line.
// ---------------------------------------------------------------------

export const rentalVehicles = vehicles.filter((v) => v.availableForRent);
export const fleetVehicles = vehicles.filter((v) => v.showInFleet);

export function getVehicle(slug: string): Vehicle | undefined {
  return vehicles.find((v) => v.slug === slug);
}
