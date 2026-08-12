/**
 * =====================================================================
 *  UTS — SINGLE SOURCE OF TRUTH
 * ---------------------------------------------------------------------
 *  Almost everything editable on the website lives in this file and its
 *  siblings:
 *      site.ts          — company info, contacts, socials  (this file)
 *      pricing.ts       — EVERY price on the website
 *      vehicles.ts      — the fleet + rent-a-car catalogue
 *      institutions.ts  — universities / academies / corporate accounts
 *      services.ts      — the service verticals
 *      routes.ts        — route stop lists
 *      trips.ts         — trips & tours
 *
 *  You do NOT need a database or an admin login to change this site.
 *  Edit the file, save, and the website updates itself in about a minute.
 *  See CONTENT-GUIDE.md in the project root for step-by-step instructions.
 *
 *  All facts below are taken from the official "UTS Corporate Profile"
 *  document. Please keep them in sync with it.
 * =====================================================================
 */

export const site = {
  name: "Usama Transport Solution",
  shortName: "UTS",
  legalTagline: "UTS — Usama Transport Solution",

  // Update these two AFTER you buy a domain name.
  domain: "usamatransport.com",
  url: "https://usamatransport.com",

  /** Official tagline from the corporate profile. */
  tagline: "Moving People. Building Trust.",
  /** Cover strapline from the corporate profile. */
  strapline: "Safe · Reliable · Professional",

  heroHeadline: "Islamabad & Rawalpindi's trusted transport partner.",
  heroSub:
    "Safe, on-time pick & drop for universities, schools, colleges, offices and call centres — plus rent-a-car and tour packages across Pakistan. Official transport partner of CUST.",

  descriptionShort:
    "Usama Transport Solution (UTS) provides safe, reliable pick & drop transport for universities, schools, colleges, offices and call centres across Islamabad and Rawalpindi, plus rent-a-car and tours nationwide.",

  /** "Serving since 2020" — per the corporate profile cover. */
  foundedYear: 2020,

  // ---- Headline trust numbers -------------------------------------
  // yearsExperience is calculated automatically so it can never go stale.
  stats: {
    /** Never shows less than the 6+ claimed in the corporate profile. */
    get yearsExperience() {
      return Math.max(6, new Date().getFullYear() - 2020);
    },
    satisfiedCustomers: "20,000+",
    serviceArea: "Islamabad & Rawalpindi",
  },

  // ---- Contact ----------------------------------------------------
  contact: {
    // CEO — the main booking number.
    phoneDisplay: "0323 0531022",
    phoneRaw: "+923230531022",
    whatsappRaw: "923230531022", // used to build wa.me links
    email: "usamatransport@gmail.com",

    ceo: {
      name: "Usama Khan",
      role: "Chief Executive Officer",
      phoneDisplay: "0323 0531022",
      phoneRaw: "+923230531022",
      whatsappRaw: "923230531022",
    },
    generalManager: {
      name: "Akash Ahmad",
      role: "General Manager",
      phoneDisplay: "0300 0782964",
      phoneRaw: "+923000782964",
      whatsappRaw: "923000782964",
    },

    city: "Islamabad & Rawalpindi",
    country: "Pakistan",
    /** Shown on the contact page. Leave as-is until a public office address is confirmed. */
    officeAddress: null as string | null,
    hours: "24/7 — we answer calls and WhatsApp any time",
  },

  // ---- The student portal (external app — NOT built here) ----------
  portal: {
    url: "https://usamatransport.web.app",
    label: "Student Portal",
    blurb:
      "Already riding with UTS? Log in with your registered WhatsApp number to submit your fee screenshot, check your status, and download your ride QR code.",
  },

  // ---- Social ------------------------------------------------------
  social: {
    facebook: "https://www.facebook.com/usamatransport",
    instagram: "https://www.instagram.com/usama_transport_solutions",
    instagramHandle: "@usama_transport_solutions",
    founderInstagram: "https://www.instagram.com/usama_yousafzai999",
    handle: "/usamatransport",
  },

  // ---- Founder -----------------------------------------------------
  founder: {
    name: "Usama Khan",
    role: "Founder & CEO",
    alma: "CUST Graduate",
    story:
      "Usama Khan started Usama Transport Solution in 2020 as a CUST student who saw a simple, unsolved problem: students needed a safe, dependable way to get to campus every day. What began with a single route and a small fleet has grown into one of the most trusted transport networks in Islamabad and Rawalpindi — now serving universities, schools, colleges, offices and call centres, and carrying thousands of passengers every day.",
    quote:
      "We don't just transport people. We connect destinations and build trust.",
  },

  /**
   * VISION & MISSION — straight from the corporate profile.
   */
  vision:
    "To become Pakistan's most trusted and innovative transportation company by delivering safe, reliable and technology-driven mobility solutions.",
  mission:
    "To provide dependable, affordable and comfortable transportation services through professional operations, modern vehicles, trained staff and exceptional customer care.",
  commitment:
    "We are committed to provide dependable, affordable and comfortable transportation services through professional management, modern fleet, trained staff and exceptional customer care.",
  purposeQuote:
    "Our purpose is simple — to make every journey safe, comfortable and memorable.",

  // ---- Photos (see /public/images/README.md for how to add) --------
  // Until you add a real photo, the site shows a clean branded placeholder.
  // To use a real photo: put the file in /public/images/ and set the value
  // below to its path, e.g. founder: "/images/founder.jpg".
  images: {
    founder: null as string | null,
    /** The fleet line-up photo — great as the homepage hero. */
    heroFleet: null as string | null,
    officeTeam: null as string | null,
  },
};

// ---- Primary navigation (order matters — reflects business priority) ----
export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/pick-and-drop", label: "Pick & Drop" },
  { href: "/rent-a-car", label: "Rent a Car" },
  { href: "/trips", label: "Trips & Tours" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

/** Secondary links — shown in the footer and the mobile drawer. */
export const secondaryLinks = [
  { href: "/services", label: "All Services" },
  { href: "/fleet", label: "Our Fleet" },
  { href: "/routes", label: "Route Finder" },
  { href: "/safety", label: "Safety Standards" },
] as const;

// ---- Helpers -----------------------------------------------------------

/** Build a WhatsApp deep link, optionally pre-filled with a message. */
export function waLink(message?: string, number: string = site.contact.whatsappRaw) {
  const base = `https://wa.me/${number}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const telLink = `tel:${site.contact.phoneRaw}`;
export const mailLink = `mailto:${site.contact.email}`;
