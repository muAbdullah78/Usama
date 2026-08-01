# Usama Transport Solution (UTS) — Website

The official business website for **Usama Transport Solution (UTS)** — CUST
student pick & drop across Islamabad and Rawalpindi, semester trips to the
northern areas, and private vehicle rentals.

Built to be **fast, SEO-friendly, and zero-maintenance**: once deployed, it runs
for years on its own. No server to babysit, no database, no monthly upkeep.

- **Framework:** Next.js 15 (App Router) + React 19
- **Styling:** Tailwind CSS
- **Animation:** Framer Motion
- **Hosting:** Vercel (recommended) — free tier is enough
- **Language:** TypeScript

---

## 🗂️ Pages

| Page | Path | Purpose |
|------|------|---------|
| Home | `/` | Overview — students first, then trips & rentals |
| Routes | `/routes` | **Searchable** stop finder + all 7 route groups (A–G) |
| Trips & Tours | `/trips` | Semester trips to the north + custom tours |
| Rent a Car | `/rent-a-car` | Private fleet (Coaster, Grand Cabin, Hiace, Karvaan) |
| About | `/about` | Usama Khan's story + the UTS journey |
| Contact | `/contact` | All contact channels + fee payment/bank details |

The **Student Portal** (fee submission & QR codes) lives at
`https://usamatransport.web.app` and is **linked** from the site — it is a
separate existing app and is intentionally **not** rebuilt here.

> **Prices are intentionally not shown** anywhere on the site (fares change each
> term). Visitors are directed to WhatsApp for current rates.

---

## ✍️ Editing content (no coding needed for most changes)

Everything editable lives in **`src/data/`**. Change a value, save, and it
updates across the whole site:

| File | What's inside |
|------|---------------|
| `src/data/site.ts` | Name, phone, email, WhatsApp, Instagram, **bank details**, portal link, founder story/quote |
| `src/data/routes.ts` | The 7 route groups and every stop |
| `src/data/vehicles.ts` | Rent-a-car fleet |
| `src/data/trips.ts` | Trip destinations |
| `src/data/content.ts` | Stats, "why us" points, portal steps, **testimonials** |

**Photos:** see [`public/images/README.md`](public/images/README.md) for how to
drop in real pictures (founder, fleet, trips).

---

## 💻 Run it locally (optional)

You need [Node.js 18+](https://nodejs.org). Then:

```bash
npm install     # first time only
npm run dev      # start the dev server
```

Open <http://localhost:3000>. Edits appear live.

To check a production build:

```bash
npm run build && npm run start
```

---

## 🚀 Deploy to the internet — full step-by-step

See **[`DEPLOYMENT.md`](DEPLOYMENT.md)** for the complete, click-by-click guide
to putting this live on Vercel and connecting a custom domain. Short version:

1. Push this repo to GitHub (the `main` branch).
2. Import the repo on [vercel.com](https://vercel.com) → it auto-detects Next.js
   → **Deploy**. You get a live `*.vercel.app` URL in ~1 minute.
3. Buy a domain (e.g. `usamatransport.com`) and add it in Vercel → Domains.
4. Set the domain in `src/data/site.ts` (`domain` + `url`) and redeploy.

Every future `git push` to `main` auto-deploys. That's the whole maintenance story.

---

## ✅ What's already handled

- Responsive (mobile-first — most students are on phones)
- SEO: metadata, Open Graph + auto-generated share card, `sitemap.xml`,
  `robots.txt`, and `LocalBusiness` structured data for Google
- Accessibility: semantic HTML, focus states, skip link, reduced-motion support
- Floating WhatsApp button on every page
- Fast: static pages, optimized fonts, minimal JavaScript
