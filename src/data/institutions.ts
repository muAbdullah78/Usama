/**
 * =====================================================================
 *  🎓  INSTITUTIONS & ACCOUNTS WE PROVIDE PICK & DROP FOR
 * ---------------------------------------------------------------------
 *  The ORDER of this list is the order they appear on the website.
 *  CUST is first because it is our largest account — keep it there.
 *
 *  TO ADD A NEW UNIVERSITY / SCHOOL / CLIENT:
 *    Copy one whole block (from `{` to `},`), paste it below, and edit
 *    the text. It automatically gets its own page, appears in the
 *    Pick & Drop list, and is added to the sitemap. No other file to touch.
 *
 *  TO ADD A LOGO:
 *    Put the logo in  public/images/institutions/  and set
 *    logo: "/images/institutions/your-file.png"
 *
 *  See CONTENT-GUIDE.md in the project root for step-by-step help.
 * =====================================================================
 */

export interface Institution {
  /** Used in the page URL: /pick-and-drop/<slug>. Keep it lowercase-with-dashes. */
  slug: string;
  /**
   * The official name. Leave as an empty string ("") if it is not
   * confirmed yet — the site will show `fallbackName` instead.
   */
  name: string;
  /** Shown only while `name` is empty. */
  fallbackName: string;
  /** Short name for chips and tight spaces. */
  shortName: string;
  /** e.g. "University", "Academy", "Corporate" */
  type: string;
  /** Where it is. */
  location: string;
  /** Full street address, or null if not published. */
  address: string | null;
  /** One-line summary used on the card. */
  tagline: string;
  /** Longer description used on its own page. */
  description: string;
  /** Bullet highlights shown on its page. */
  highlights: string[];
  /** true = this is our flagship account and gets extra prominence. */
  flagship: boolean;
  /** true = we are a formally appointed transport partner. */
  officialPartner: boolean;
  /** Matches a route group id in routes.ts, or null if routes aren't published. */
  routeGroupId: string | null;
  /** Show the student portal / fee payment section on this page? */
  showStudentPortal: boolean;
  /** null → shows a branded placeholder. */
  logo: string | null;
  image: string | null;
  /** Set to false to hide it from the website without deleting it. */
  published: boolean;
}

export const institutions: Institution[] = [
  // -------------------------------------------------------------------
  //  ⭐ FLAGSHIP ACCOUNT — keep CUST first.
  // -------------------------------------------------------------------
  {
    slug: "cust",
    name: "Capital University of Science & Technology (CUST)",
    fallbackName: "",
    shortName: "CUST",
    type: "University",
    location: "Islamabad Expressway, Kahuta Road, Zone-V, Islamabad",
    address: "Capital University of Science & Technology, Islamabad Expressway, Kahuta Road, Zone-V, Islamabad",
    tagline: "Our largest account and official university transport partner.",
    description:
      "CUST is where Usama Transport Solution began, and it remains our largest and most important account. As the university's official transport partner we run the widest network of routes on campus — covering Islamabad, Rawalpindi and the surrounding areas — and carry students, faculty and staff to campus every working day. Every CUST route is planned around class timings, monitored for punctuality, and operated by drivers our students know by name.",
    highlights: [
      "Official transport partner of CUST",
      "The widest route network of any CUST transport provider",
      "Routes planned around class and lab timings",
      "Dedicated student portal for fee submission and ride QR codes",
      "Air-conditioned Coasters and vans on every route",
      "Drivers verified, trained and familiar with every stop",
    ],
    flagship: true,
    officialPartner: true,
    routeGroupId: "cust",
    showStudentPortal: true,
    logo: null, // e.g. "/images/institutions/cust.png"
    image: null,
    published: true,
  },

  {
    slug: "muslim-youth-university",
    name: "Muslim Youth University, Islamabad",
    fallbackName: "",
    shortName: "MYU",
    type: "University",
    location: "Islamabad",
    address: null,
    tagline: "Daily pick & drop for MYU students, faculty and staff.",
    description:
      "We provide safe and punctual daily pick & drop for Muslim Youth University in Islamabad, with routes covering the main residential sectors of Islamabad and Rawalpindi. Timings are set around the university's schedule and reviewed each semester as student numbers change.",
    highlights: [
      "Daily pick & drop across Islamabad and Rawalpindi",
      "Routes matched to university timings",
      "Air-conditioned, well-maintained vehicles",
      "Verified and experienced drivers",
    ],
    flagship: false,
    officialPartner: false,
    routeGroupId: null,
    showStudentPortal: false,
    logo: null,
    image: null,
    published: true,
  },

  {
    slug: "university-of-rawalpindi",
    name: "University of Rawalpindi",
    fallbackName: "",
    shortName: "UoR",
    type: "University",
    location: "Main GT Road, near DHA-1, Rawalpindi",
    address: "University of Rawalpindi, Main GT Rd, near DHA-1, opposite High Court, Rawalpindi, 46000",
    tagline: "Reliable student transport across Rawalpindi and Islamabad.",
    description:
      "We serve the University of Rawalpindi on Main GT Road with daily student pick & drop, connecting the campus to residential areas across Rawalpindi and Islamabad. Routes are planned to keep travel time short and pick-up points close to home.",
    highlights: [
      "Campus on Main GT Road, opposite the High Court",
      "Routes across Rawalpindi and Islamabad",
      "Multiple pick-up points per route",
      "Air-conditioned vehicles with trained drivers",
    ],
    flagship: false,
    officialPartner: false,
    routeGroupId: null,
    showStudentPortal: false,
    logo: null,
    image: null,
    published: true,
  },

  // -------------------------------------------------------------------
  //  ✏️  ACADEMY — name not confirmed yet.
  //  When you get the real name, type it into `name` below. That's it —
  //  the page title, the URL text, the cards and the sitemap all update.
  //  (The URL itself stays /pick-and-drop/academy-islamabad unless you
  //   also change the `slug`.)
  // -------------------------------------------------------------------
  {
    slug: "academy-islamabad",
    name: "", // ← type the real academy name here
    fallbackName: "Leading Academy, Islamabad",
    shortName: "Academy",
    type: "Academy",
    location: "Islamabad",
    address: null,
    tagline: "Safe, disciplined pick & drop for academy students.",
    description:
      "We provide dedicated pick & drop for one of Islamabad's leading academies, with verified routes, trained drivers and timings built around class schedules. Parents get a single point of contact and a driver who knows the route.",
    highlights: [
      "Verified routes and fixed pick-up points",
      "Background-checked, trained drivers",
      "Timings matched to class schedules",
      "Direct contact line for parents",
    ],
    flagship: false,
    officialPartner: false,
    routeGroupId: null,
    showStudentPortal: false,
    logo: null,
    image: null,
    published: true,
  },

  // -------------------------------------------------------------------
  //  Corporate / call centres — deliberately not named individually.
  // -------------------------------------------------------------------
  {
    slug: "call-centres-and-offices",
    name: "Call Centres & Corporate Offices",
    fallbackName: "",
    shortName: "Corporate",
    type: "Corporate",
    location: "Islamabad & Rawalpindi",
    address: null,
    tagline: "Shift-based staff transport for call centres and offices.",
    description:
      "We run staff pick & drop for call centres and corporate offices across Islamabad and Rawalpindi — including late-night and early-morning shift transport, which is where most providers fall short. Routes are built around your shift roster, not ours, and vehicles are assigned per shift so your team arrives together and on time.",
    highlights: [
      "Late-night and early-morning shift coverage",
      "Routes built around your shift roster",
      "Dedicated vehicles per shift",
      "GPS tracking and a named account contact",
      "Monthly invoicing and contract terms available",
      "Female staff transport handled with dedicated arrangements",
    ],
    flagship: false,
    officialPartner: false,
    routeGroupId: null,
    showStudentPortal: false,
    logo: null,
    image: null,
    published: true,
  },
];

// ---------------------------------------------------------------------
//  Helpers — no need to edit below this line.
// ---------------------------------------------------------------------

/** The name to show: the real name if set, otherwise the fallback. */
export function displayName(i: Institution): string {
  return i.name.trim() !== "" ? i.name : i.fallbackName;
}

/** true when the real name hasn't been filled in yet. */
export function isNamePending(i: Institution): boolean {
  return i.name.trim() === "";
}

export const publishedInstitutions = institutions.filter((i) => i.published);

export const flagshipInstitution =
  publishedInstitutions.find((i) => i.flagship) ?? publishedInstitutions[0];

export function getInstitution(slug: string): Institution | undefined {
  return institutions.find((i) => i.slug === slug);
}
