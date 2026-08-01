import { routeGroups, totalStops } from "./routes";

/** Headline stats. Update the copy to match real numbers when you have them. */
export const stats = [
  { value: `${routeGroups.length}`, label: "Route groups", sub: "Across the twin cities" },
  { value: `${totalStops}+`, label: "Pick & drop stops", sub: "Islamabad & Rawalpindi" },
  { value: "Thousands", label: "Students served", sub: "Every semester" },
  { value: "CUST", label: "Official partner", sub: "University transport" },
];

export const whyUs = [
  {
    title: "Safe & on-time, always",
    desc: "Professional, courteous drivers and a maintained fleet get you to campus on schedule, every day.",
    icon: "shield",
  },
  {
    title: "Built for students",
    desc: "Founded by a CUST graduate — routes, timings and fares are designed around student life.",
    icon: "graduation",
  },
  {
    title: "Widest coverage",
    desc: "Seven route groups reaching every corner of Islamabad, Rawalpindi, Wah Cantt and Taxila.",
    icon: "map",
  },
  {
    title: "Reasonable fares",
    desc: "Reliable service at fair, student-friendly prices — with a simple monthly fee structure.",
    icon: "wallet",
  },
  {
    title: "Officially partnered",
    desc: "Trusted enough to become CUST's official transport partner and the largest network on campus.",
    icon: "badge",
  },
  {
    title: "Easy digital portal",
    desc: "Submit your fee, track your status and get your ride QR code — all online, in three steps.",
    icon: "smartphone",
  },
];

/** The 3-step fee confirmation flow (matches the student portal process). */
export const portalSteps = [
  {
    step: 1,
    title: "Log in with your WhatsApp number",
    desc: "Visit the UTS portal and sign in using the WhatsApp number registered in your UTS group.",
  },
  {
    step: 2,
    title: "Upload your payment screenshot",
    desc: "Transfer the fee to the UTS account, then upload a clear screenshot and select your payment amount.",
  },
  {
    step: 3,
    title: "Download your ride QR code",
    desc: "Once confirmed, a QR code is generated on the portal — save it on your phone, it's checked during commute.",
  },
];

/**
 * TESTIMONIALS
 * ----------------------------------------------------------------------
 * We do NOT show made-up reviews as if they were real. Until you have
 * genuine, attributable student reviews:
 *   - `hasRealTestimonials` stays `false`
 *   - the site shows the honest "what students value" section below
 *     (no star ratings, no invented quotes)
 *
 * When you collect real reviews (with permission), paste them into
 * `testimonials`, then set `hasRealTestimonials = true`. The section will
 * switch to showing the real quotes with star ratings.
 */
export const hasRealTestimonials = false;

export const testimonials: Array<{
  name: string;
  detail: string;
  quote: string;
}> = [
  // Example shape — replace with REAL reviews, then flip the flag above:
  // { name: "Ahmed R.", detail: "BS SE, CUST", quote: "Always on time…" },
];

/** Honest value points shown until real testimonials exist (no fake quotes). */
export const studentValues = [
  {
    title: "On time, every day",
    desc: "Students plan their whole morning around us — and we make sure the bus is there when it should be.",
  },
  {
    title: "Fares built for students",
    desc: "Reliable service at fair, student-friendly prices, with a simple monthly fee and no surprises.",
  },
  {
    title: "Safety first, always",
    desc: "Careful, professional drivers and a well-maintained fleet — the reason parents trust UTS too.",
  },
];
