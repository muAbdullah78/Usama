/**
 * =====================================================================
 *  🧭  OUR SERVICES
 * ---------------------------------------------------------------------
 *  The eight service verticals from the UTS Corporate Profile, plus
 *  rent-a-car and tours. Each one gets its own page automatically at
 *  /services/<slug>.
 *
 *  TO ADD A SERVICE: copy a whole block, paste it in, edit the text.
 *  TO REORDER: move the blocks around — the website follows this order.
 *  TO HIDE ONE: change `published: true` to `published: false`.
 *
 *  `icon` uses names from the lucide-react icon set (lucide.dev/icons).
 * =====================================================================
 */

export type ServiceGroup = "education" | "corporate" | "travel";

export interface Service {
  slug: string;
  title: string;
  /** Which section of the services page it sits under. */
  group: ServiceGroup;
  /** Short description for cards — keep it under about 18 words. */
  cardDescription: string;
  /** Longer copy for the service's own page. */
  description: string;
  /** What's included — shown as a checklist. */
  includes: string[];
  /** Vehicle slugs we usually assign to this service (from vehicles.ts). */
  recommendedVehicles: string[];
  /** Icon name from lucide-react. */
  icon: string;
  /** Is this a business-to-business contract service? Changes the CTA. */
  isContract: boolean;
  published: boolean;
}

export const serviceGroups: { id: ServiceGroup; title: string; blurb: string }[] = [
  {
    id: "education",
    title: "Education",
    blurb: "Daily pick & drop for universities, colleges, schools and academies.",
  },
  {
    id: "corporate",
    title: "Corporate & Industry",
    blurb: "Shift-based staff transport for offices, call centres and industrial sites.",
  },
  {
    id: "travel",
    title: "Travel & Rental",
    blurb: "Rent-a-car, tours and event transport across Pakistan.",
  },
];

export const services: Service[] = [
  {
    slug: "university-transportation",
    title: "University Transportation",
    group: "education",
    cardDescription:
      "Safe and punctual pick & drop for students, faculty and staff on well-planned routes.",
    description:
      "University transport is our largest business and the service we have refined the longest. We plan routes around class and lab timings, place pick-up points close to where students actually live, and run air-conditioned Coasters and vans on every route. As the official transport partner of CUST, we operate the widest campus route network of any provider — and we bring that same planning to every university we serve.",
    includes: [
      "Routes planned around class and lab timings",
      "Multiple pick-up points across Islamabad & Rawalpindi",
      "Air-conditioned Coasters and vans",
      "Verified, trained drivers who know every stop",
      "GPS tracking and route monitoring",
      "Dedicated student portal for fees and ride passes",
    ],
    recommendedVehicles: ["toyota-coaster", "hiace-commuter", "toyota-grand-cabin"],
    icon: "graduation-cap",
    isContract: true,
    published: true,
  },
  {
    slug: "college-transportation",
    title: "College Transportation",
    group: "education",
    cardDescription:
      "Comfortable, affordable transport for college students with multiple pickup points.",
    description:
      "Comfortable and affordable transportation for college students, with multiple pickup points so students spend less time walking to a stop and more time in class. Routes are reviewed each term as enrolment changes, and fares are kept deliberately accessible for students.",
    includes: [
      "Multiple pickup points per route",
      "Affordable monthly student fares",
      "Air-conditioned vehicles",
      "Timings matched to college schedules",
      "Trained and verified drivers",
    ],
    recommendedVehicles: ["toyota-coaster", "hiace-commuter"],
    icon: "book-open",
    isContract: true,
    published: true,
  },
  {
    slug: "school-transportation",
    title: "School Transportation",
    group: "education",
    cardDescription:
      "Safe, secure and disciplined transport for school students with verified routes.",
    description:
      "School transport carries the highest duty of care of anything we do. Every driver on a school route is background-verified and trained, routes are fixed and verified in advance, and vehicles carry seat belts, a first-aid kit and a fire extinguisher. Parents get a direct line to a named contact rather than a call centre.",
    includes: [
      "Background-verified, trained drivers",
      "Fixed, verified routes and stops",
      "Seat belts, first-aid kit and fire extinguisher on board",
      "Direct contact line for parents",
      "Punctual morning and afternoon timings",
    ],
    recommendedVehicles: ["hiace-commuter", "suzuki-every", "changan-karvaan"],
    icon: "school",
    isContract: true,
    published: true,
  },
  {
    slug: "office-transportation",
    title: "Office Transportation",
    group: "corporate",
    cardDescription:
      "Reliable employee transport that ensures a timely commute, comfort and productivity.",
    description:
      "Reliable employee transport solutions that get your team to work on time and in comfort. We build the route around your office hours, assign a consistent vehicle and driver, and provide a single account contact so issues are resolved without a ticket queue.",
    includes: [
      "Routes built around your office hours",
      "Consistent vehicle and driver assignment",
      "Named account manager",
      "Monthly invoicing and contract terms",
      "GPS tracking on every vehicle",
    ],
    recommendedVehicles: ["hiace-commuter", "toyota-grand-cabin", "toyota-coaster"],
    icon: "briefcase",
    isContract: true,
    published: true,
  },
  {
    slug: "corporate-staff-transport",
    title: "Corporate & Call Centre Staff Transport",
    group: "corporate",
    cardDescription:
      "Shift-based staff transport for call centres and corporate offices, including night shifts.",
    description:
      "Call centres run when most transport providers have gone home. We specialise in shift-based staff transport across Islamabad and Rawalpindi, including late-night and early-morning shifts, with routes built around your roster rather than a fixed timetable. Vehicles are assigned per shift so your team arrives together, and dedicated arrangements are available for female staff.",
    includes: [
      "Late-night and early-morning shift coverage",
      "Routes built around your shift roster",
      "Dedicated vehicles assigned per shift",
      "Dedicated arrangements for female staff",
      "GPS tracking and named account contact",
      "Customised contracts for organisations of any size",
    ],
    recommendedVehicles: ["hiace-commuter", "toyota-coaster", "toyota-grand-cabin"],
    icon: "headset",
    isContract: true,
    published: true,
  },
  {
    slug: "industrial-transportation",
    title: "Industrial Transportation",
    group: "corporate",
    cardDescription:
      "Efficient transport for industrial staff with dedicated routes and on-time service.",
    description:
      "Efficient transport solutions for industrial staff, with dedicated routes and shift-aligned timings. We understand that a late vehicle on an industrial site means a late production line, so punctuality is measured and reported rather than assumed.",
    includes: [
      "Dedicated routes per site and shift",
      "Shift-aligned timings",
      "Capacity for large workforces",
      "Punctuality monitoring and reporting",
      "Contract terms with monthly invoicing",
    ],
    recommendedVehicles: ["toyota-coaster", "hiace-commuter"],
    icon: "factory",
    isContract: true,
    published: true,
  },
  {
    slug: "rent-a-car",
    title: "Rent a Car",
    group: "travel",
    cardDescription:
      "Coasters, Grand Cabins, Hiace and compact vans with a professional driver, per day.",
    description:
      "Rent any vehicle in our fleet by the day, with a professional driver included. Our rental vehicles are the same clean, air-conditioned, well-maintained vehicles we run on our institutional routes — not a separate, older fleet. Rates are published openly, charged per day, and fuel is billed separately.",
    includes: [
      "Professional, experienced driver included",
      "Published per-day rates with no hidden charges",
      "Air-conditioned, clean, well-maintained vehicles",
      "Available for city use and out-of-city trips",
      "24/7 booking on WhatsApp",
    ],
    recommendedVehicles: ["toyota-coaster", "toyota-grand-cabin", "hiace-commuter", "changan-karvaan"],
    icon: "car-front",
    isContract: false,
    published: true,
  },
  {
    slug: "trips-and-tours",
    title: "Trips & Tours",
    group: "travel",
    cardDescription:
      "Northern areas, family trips, honeymoon packages and corporate tours nationwide.",
    description:
      "We run tour transport across Pakistan — most often to the northern areas, and regularly for family holidays, honeymoon packages and corporate retreats. You get a driver who has done the route before, a vehicle rated for mountain roads, and a plan agreed before you leave rather than negotiated on the way.",
    includes: [
      "Northern areas tours",
      "Honeymoon and family trips",
      "Corporate trips and retreats",
      "Drivers experienced on mountain routes",
      "Flexible multi-day itineraries",
    ],
    recommendedVehicles: ["toyota-grand-cabin", "toyota-coaster", "hiace-commuter"],
    icon: "mountain-snow",
    isContract: false,
    published: true,
  },
  {
    slug: "event-transportation",
    title: "Event Transportation",
    group: "travel",
    cardDescription:
      "Professional transport for weddings, seminars, conferences and special occasions.",
    description:
      "Professional transport for events, seminars, conferences, workshops and weddings. We coordinate multiple vehicles to arrive together, hold to a schedule you set in advance, and provide a single point of contact on the day so you are not calling five drivers.",
    includes: [
      "Multiple vehicles coordinated to arrive together",
      "Wedding and baraat transport",
      "Seminars, conferences and workshops",
      "A single point of contact on the day",
      "Flexible timings and standby vehicles",
    ],
    recommendedVehicles: ["toyota-coaster", "toyota-grand-cabin", "hiace-commuter"],
    icon: "calendar-check",
    isContract: false,
    published: true,
  },
  {
    slug: "customized-transport-solutions",
    title: "Customized Transport Solutions",
    group: "corporate",
    cardDescription:
      "Tailored transport plans with flexible routes and schedules built around your requirement.",
    description:
      "If none of the above quite fits, we will build the plan around you. Tailored transportation with flexible routes and schedules, sized to your headcount and budget — this is how most of our long-term contracts started.",
    includes: [
      "Routes and schedules designed to your requirement",
      "Any fleet size, from one vehicle upward",
      "Short-term and long-term contracts",
      "Transparent pricing agreed in advance",
    ],
    recommendedVehicles: ["toyota-coaster", "hiace-commuter", "toyota-grand-cabin", "changan-karvaan"],
    icon: "sliders-horizontal",
    isContract: true,
    published: true,
  },
];

// ---------------------------------------------------------------------
//  Helpers — no need to edit below this line.
// ---------------------------------------------------------------------

export const publishedServices = services.filter((s) => s.published);

export function servicesInGroup(group: ServiceGroup): Service[] {
  return publishedServices.filter((s) => s.group === group);
}

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}
