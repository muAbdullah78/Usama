/**
 * UTS TRIPS & TOURS
 * ----------------------------------------------------------------------
 * Every semester UTS runs student trips to Pakistan's northern areas at
 * student-adjusted prices, plus custom family, corporate and event tours.
 * Destinations below are illustrative of where UTS travels — update the
 * list and add real photos as trips are announced.
 */

export interface TripDestination {
  name: string;
  region: string;
  blurb: string;
  tags: string[];
  /** null → branded placeholder. Set a path once you add a photo,
   *  e.g. "/images/trip-hunza.jpg". */
  image: string | null;
}

export const tripDestinations: TripDestination[] = [
  {
    name: "Hunza & Nagar Valley",
    region: "Gilgit-Baltistan",
    blurb:
      "Attabad Lake, Passu Cones and the Karakoram Highway — the classic UTS semester trip to the roof of Pakistan.",
    tags: ["3–5 days", "Semester trip", "Student favourite"],
    image: null,
  },
  {
    name: "Skardu & Shangrila",
    region: "Gilgit-Baltistan",
    blurb:
      "Deosai plains, Shangrila Resort and the Katpana desert — big landscapes for adventurous groups.",
    tags: ["4–6 days", "Adventure", "Northern areas"],
    image: null,
  },
  {
    name: "Naran, Kaghan & Saif-ul-Malook",
    region: "Khyber Pakhtunkhwa",
    blurb:
      "The lakes-and-meadows route that's perfect for a shorter semester getaway close to the twin cities.",
    tags: ["2–3 days", "Weekend", "Group tour"],
    image: null,
  },
  {
    name: "Swat & Kalam",
    region: "Khyber Pakhtunkhwa",
    blurb:
      "Green valleys, rivers and pine forests — an easy, scenic favourite for first-time northern travellers.",
    tags: ["3–4 days", "Scenic", "Family friendly"],
    image: null,
  },
  {
    name: "Murree & Galiyat",
    region: "Punjab / KP",
    blurb:
      "A quick, budget-friendly escape into the hills — great for a day trip or a short weekend with friends.",
    tags: ["1–2 days", "Budget", "Day trip"],
    image: null,
  },
  {
    name: "Fairy Meadows & Nanga Parbat",
    region: "Gilgit-Baltistan",
    blurb:
      "Base-camp views of the world's ninth-highest peak — a bucket-list trek for the adventurous.",
    tags: ["4–6 days", "Trek", "Bucket list"],
    image: null,
  },
];

export const tripPerks = [
  {
    title: "Student-adjusted prices",
    desc: "Trips are costed and adjusted specifically so students can actually afford to go.",
  },
  {
    title: "Every semester",
    desc: "There's always a UTS trip on the calendar — you won't miss the season.",
  },
  {
    title: "Safe, driven by pros",
    desc: "The same professional drivers and well-kept fleet you trust for your daily ride.",
  },
  {
    title: "Custom & corporate tours",
    desc: "Planning your own group trip? UTS arranges fully customised itineraries too.",
  },
];
