/**
 * =====================================================================
 *  UTS — SINGLE SOURCE OF TRUTH
 * ---------------------------------------------------------------------
 *  Almost everything editable on the website lives in this file and its
 *  siblings (routes.ts, vehicles.ts, trips.ts). Change a phone number,
 *  a social link, or a headline here and it updates everywhere.
 *
 *  NOTE ON PRICES: By request, monthly transport fares are intentionally
 *  NOT published on the website because they change every few months.
 *  The Rent-a-Car page also shows "contact for current rates".
 * =====================================================================
 */

export const site = {
  name: "Usama Transport Solution",
  shortName: "UTS",
  legalTagline: "UTS — Usama Transport Solution",
  // Used in <title> templates and SEO. Update after you buy the domain.
  domain: "usamatransport.com",
  url: "https://usamatransport.com",

  tagline: "Reliable & Reasonable Transport, Every Journey.",
  heroHeadline: "The trusted transport partner for CUST students.",
  heroSub:
    "Safe, on-time university pick & drop across Islamabad and Rawalpindi — plus semester trips to the north and premium private rentals. Officially partnered with CUST.",

  descriptionShort:
    "Usama Transport Solution (UTS) provides reliable university pick & drop for CUST students across Islamabad and Rawalpindi, semester trips to Pakistan's northern areas, and private vehicle rentals.",

  foundedYear: 2019,

  // ---- Contact ----------------------------------------------------
  contact: {
    phoneDisplay: "+92 323 0531022",
    phoneRaw: "+923230531022",
    whatsappRaw: "923230531022", // used to build wa.me links
    email: "usama.transport.solutions@gmail.com",
    generalManager: {
      name: "Akash Ahmad",
      role: "General Manager, UTS",
      phoneDisplay: "0300 0782964",
      phoneRaw: "+923000782964",
    },
    city: "Islamabad & Rawalpindi",
    country: "Pakistan",
  },

  // ---- The student portal (external app — NOT built here) ----------
  portal: {
    url: "https://usamatransport.web.app",
    label: "Student Portal",
    blurb:
      "Already riding with UTS? Log in with your registered WhatsApp number to submit your fee screenshot, check your status, and download your ride QR code.",
  },

  // ---- Fee payment / bank details ---------------------------------
  payment: {
    accountTitle: "Usama Khan",
    bank: "Habib Bank Limited (HBL)",
    accountNumber: "22497948711603",
    iban: "PK74HABB0022497948711603",
  },

  // ---- Social ------------------------------------------------------
  social: {
    instagram: "https://www.instagram.com/usama_transport_solutions",
    instagramHandle: "@usama_transport_solutions",
    founderInstagram: "https://www.instagram.com/usama_yousafzai999",
  },

  // ---- Founder -----------------------------------------------------
  founder: {
    name: "Usama Khan",
    role: "Founder & CEO",
    alma: "CUST Graduate",
    story:
      "Usama Khan started Usama Transport Solution as a CUST student who saw a simple, unsolved problem: the university had no transport of its own, and students needed a safe, dependable way to get to campus every day. What began with a single route has grown into the largest student transport network at CUST — now an official university transport partner serving thousands of students across Islamabad and Rawalpindi.",
    quote:
      "I built UTS for students, like I once was. Every route, every trip, every ride is about getting you there safely, on time, and at a price that's fair.",
  },

  // ---- Photos (see /public/images/README.md for how to add) --------
  // Until you add a real photo, the site shows a clean branded placeholder.
  // To use a real photo: drop the file in /public/images/ and set the value
  // below to its path, e.g. founder: "/images/founder.jpg".
  // (The social-share / SEO card is generated automatically — no file needed.)
  images: {
    founder: null as string | null,
    heroBus: null as string | null,
  },
};

// ---- Primary navigation (order matters — reflects business priority) ----
export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/routes", label: "Routes" },
  { href: "/trips", label: "Trips & Tours" },
  { href: "/rent-a-car", label: "Rent a Car" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

// ---- Helpers -----------------------------------------------------------
export function waLink(message?: string) {
  const base = `https://wa.me/${site.contact.whatsappRaw}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const telLink = `tel:${site.contact.phoneRaw}`;
export const mailLink = `mailto:${site.contact.email}`;
