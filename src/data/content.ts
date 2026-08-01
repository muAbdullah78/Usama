import { routeGroups, totalStops } from "./routes";

/** Headline stats. Update the copy to match real numbers when you have them. */
export const stats = [
  { value: `${routeGroups.length}`, label: "Route groups", sub: "Across the twin cities" },
  { value: `${totalStops}+`, label: "Pick & drop stops", sub: "Islamabad & Rawalpindi" },
  { value: "1000s", label: "Students served", sub: "Every semester" },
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
 * TESTIMONIALS — ⚠️ PLACEHOLDER EXAMPLES.
 * Replace these with real student reviews before / soon after launch.
 * Keep the same shape (name, detail, quote).
 */
export const testimonials = [
  {
    name: "CUST Student",
    detail: "BS Software Engineering",
    quote:
      "The bus is always on time and the driver is really respectful. Been using UTS for two years and never had an issue getting to campus.",
  },
  {
    name: "CUST Student",
    detail: "BBA",
    quote:
      "Booked a semester trip to Hunza with UTS — well organised and genuinely affordable for students. Would do it again.",
  },
  {
    name: "Parent",
    detail: "Rawalpindi",
    quote:
      "As a parent, the thing I care about is safety. UTS drivers are careful and the pick & drop is reliable every single day.",
  },
];
