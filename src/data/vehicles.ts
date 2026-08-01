/**
 * UTS RENT-A-CAR FLEET
 * ----------------------------------------------------------------------
 * Prices are intentionally NOT listed (rates are quoted per booking and
 * change over time). Each vehicle links out to WhatsApp for a live quote.
 * "With driver, without fuel — rates per day."
 */

export interface Vehicle {
  slug: string;
  name: string;
  seats: string;
  category: string;
  blurb: string;
  bestFor: string[];
  /** null → shows a branded placeholder. Set to a path once you add a photo,
   *  e.g. "/images/fleet-coaster.jpg". */
  image: string | null;
}

export const vehicles: Vehicle[] = [
  {
    slug: "toyota-coaster",
    name: "Toyota Coaster",
    seats: "30 Seater",
    category: "Luxury Coach",
    blurb:
      "Our flagship coach for large groups — spacious, air-conditioned and built for long, comfortable journeys across the country.",
    bestFor: ["Large group tours", "Corporate travel", "Wedding events"],
    image: null, // suggested filename: /images/fleet-coaster.jpg
  },
  {
    slug: "toyota-grand-cabin",
    name: "Toyota Grand Cabin",
    seats: "12 / 14 / 16 Seater",
    category: "Premium Van",
    blurb:
      "The premium choice for family and group travel — high roof, reclining seats and a smooth ride for the northern areas and beyond.",
    bestFor: ["Family trips", "Northern areas", "Group tours"],
    image: null, // suggested filename: /images/fleet-grand-cabin.jpg
  },
  {
    slug: "hiace-commuter",
    name: "Hiace Commuter",
    seats: "12 / 14 / 16 Seater",
    category: "Comfort Van",
    blurb:
      "A dependable, comfortable van that handles city runs and highway trips alike — a favourite for events and mid-size groups.",
    bestFor: ["City transfers", "Events", "Corporate trips"],
    image: null, // suggested filename: /images/fleet-hiace.jpg
  },
  {
    slug: "changan-karvaan",
    name: "Changan Karvaan",
    seats: "7 Seater",
    category: "Compact Van",
    blurb:
      "Nimble and economical for smaller groups and family outings — easy on tight roads without giving up comfort.",
    bestFor: ["Small families", "Airport runs", "Day trips"],
    image: null, // suggested filename: /images/fleet-karvaan.jpg
  },
];

export const rentFeatures = [
  {
    title: "Professional Drivers",
    desc: "Experienced, courteous driving staff who know the roads.",
    icon: "steering",
  },
  {
    title: "New Model Vehicles",
    desc: "Clean, comfortable and well-maintained fleet.",
    icon: "sparkles",
  },
  {
    title: "Personalised Transport",
    desc: "Tailored solutions arranged exactly around your plan.",
    icon: "route",
  },
  {
    title: "Safe & Reliable",
    desc: "Your safety is our first priority — 24/7 service.",
    icon: "shield",
  },
];

export const rentUseCases = [
  "Northern Areas Trips",
  "Honeymoon Trips",
  "Family Trips",
  "Corporate Trips",
  "Wedding Events",
];
