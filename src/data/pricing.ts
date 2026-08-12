/**
 * =====================================================================
 *  💰  ALL PRICES ON THE WEBSITE LIVE IN THIS ONE FILE
 * ---------------------------------------------------------------------
 *  TO CHANGE A PRICE: find the vehicle below and change the number.
 *  Nothing else. Save the file and the website updates in ~1 minute.
 *
 *  RULES:
 *   • Write numbers WITHOUT commas, spaces or "PKR".
 *        ✅  18000          ❌  18,000     ❌  "PKR 18000"
 *   • Write `null` (no quotes) to hide a price and show
 *     "Contact for rate" instead.
 *   • Don't delete the commas at the end of each line.
 *
 *  See CONTENT-GUIDE.md in the project root for pictures and full steps.
 * =====================================================================
 */

/**
 * MASTER SWITCH.
 * true  = show prices across the whole website.
 * false = hide every price and show "Contact for rate" instead.
 * Useful if rates are changing and you don't want old numbers showing.
 */
export const showPrices = true;

/**
 * The month/year your rates were last reviewed.
 * Shown on the site as "Rates effective <this text>" so customers know
 * the prices are current. Please update it whenever you change a price.
 */
export const pricesUpdated = "August 2026";

/**
 * RENT-A-CAR DAILY RATES — Pakistani Rupees, per day.
 *
 * Every rate below INCLUDES a professional driver and EXCLUDES fuel.
 * (If that ever changes, edit `rentalTerms` further down.)
 *
 * The key on the left (e.g. "toyota-coaster") must match the vehicle's
 * `slug` in vehicles.ts — don't change those.
 */
export const rentACarDaily: Record<string, number | null> = {
  "toyota-coaster": 18000,
  "toyota-grand-cabin": 12000,
  "hiace-commuter": 9000,
  "changan-karvaan": 7000,

  // ⚠️ No rate supplied yet for the Suzuki Every.
  // Replace null with a number (e.g. 6000) when you decide the rate.
  "suzuki-every": null,
};

/**
 * The terms shown underneath the rate cards.
 * Edit the wording here and it changes everywhere on the site.
 */
export const rentalTerms = {
  currency: "PKR",
  unit: "per day",
  included: [
    "Professional, experienced and courteous driver",
    "Air-conditioned, clean and well-maintained vehicle",
    "24/7 booking and support",
  ],
  excluded: [
    "Fuel is not included in the daily rate",
    "Toll taxes and parking charges (where applicable)",
    "Driver accommodation on multi-day out-of-city trips",
  ],
  notes: [
    "All rates are charged strictly on a per-day basis.",
    "Rates may vary for out-of-city and multi-day bookings — please confirm on WhatsApp.",
  ],
};

/**
 * MONTHLY PICK & DROP FARES.
 *
 * These are the monthly student / staff transport fares. They depend on
 * the route and distance, so by default the website does NOT show a number
 * and instead invites people to ask.
 *
 * If you want to publish a starting price, replace null with a number,
 * e.g.  fromMonthly: 8000
 */
export const pickAndDropPricing = {
  /** Lowest monthly fare you want to advertise, or null to hide. */
  fromMonthly: null as number | null,
  note: "Monthly fares depend on your route and pick-up point. Send us your area on WhatsApp for an exact fare.",
};

/**
 * TRIPS & TOURS.
 * Per-trip prices live on each trip in trips.ts, because every tour is
 * costed differently. Set a trip's price to null to show "Contact for rate".
 */

// ---------------------------------------------------------------------
//  Helpers — you do not need to edit anything below this line.
// ---------------------------------------------------------------------

/** Formats 18000 → "PKR 18,000". */
export function formatPKR(amount: number): string {
  return `PKR ${amount.toLocaleString("en-PK")}`;
}

/**
 * Returns a ready-to-display price string for a vehicle, honouring the
 * `showPrices` master switch and null ("Contact for rate") values.
 */
export function rentalPriceLabel(slug: string): string {
  if (!showPrices) return "Contact for rate";
  const amount = rentACarDaily[slug];
  if (amount == null) return "Contact for rate";
  return formatPKR(amount);
}

/** Returns the raw number, or null when there is no published rate. */
export function rentalPriceValue(slug: string): number | null {
  if (!showPrices) return null;
  return rentACarDaily[slug] ?? null;
}
