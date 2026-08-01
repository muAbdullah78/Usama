# 🚀 Deployment & Handoff Guide — UTS Website

This is the complete, click-by-click guide to taking the UTS website **live** and
making it **run for years on its own**. No prior DevOps knowledge needed.

Follow it top to bottom. Estimated time: **30–45 minutes** (plus waiting for the
domain to activate).

---

## Part 1 — Put the code on GitHub

The code already lives on the branch `claude/uts-transport-website-tlms01`. Once
the pull request is **merged into `main`**, you're ready to deploy.

1. Open the repository on GitHub.
2. Find the open Pull Request for this website → **review → Merge**.
3. The `main` branch now has the full website.

*(If you prefer, you can deploy directly from the branch — Vercel supports that
too — but merging to `main` is cleaner.)*

---

## Part 2 — Deploy on Vercel (free, ~2 minutes)

Vercel is made by the creators of Next.js — it's the easiest, most reliable host
for this site, and the free "Hobby" plan is enough.

1. Go to **[vercel.com](https://vercel.com)** and **Sign up with GitHub**.
2. Click **Add New… → Project**.
3. Find and **Import** the `Usama` repository.
4. Vercel auto-detects **Next.js** — you don't need to change any settings.
   - Framework Preset: `Next.js` ✅
   - Build Command: `next build` (auto)
   - Output: (auto)
   - **Leave everything default and click "Deploy".**
5. Wait ~1 minute. You'll get a live URL like `usama-transport.vercel.app`.

🎉 **The site is now live on the internet.**

> **Auto-deploy:** From now on, every time you push to `main` (or merge a PR),
> Vercel rebuilds and redeploys automatically. You never touch a server.

---

## Part 3 — Buy a custom domain

A domain makes it look professional and helps people find UTS in search.

### Where to buy
Any registrar works. Popular, reliable options:
- **[Namecheap](https://www.namecheap.com)** (good value, easy)
- **[GoDaddy](https://www.godaddy.com)**
- **Cloudflare Registrar** (at-cost pricing)

### What to buy
Something short and brandable, for example:
- `usamatransport.com`
- `utstransport.com`
- `uts.com.pk` *(a `.pk` domain needs PKNIC registration; `.com` is simplest)*

A `.com` costs roughly **PKR 3,000–4,000/year**. That's the only recurring cost
of the whole site (Vercel hosting is free).

---

## Part 4 — Connect the domain to Vercel

1. In your Vercel project → **Settings → Domains**.
2. Type your domain (e.g. `usamatransport.com`) → **Add**.
3. Vercel shows you DNS records to set. You have two easy options:

   **Option A (simplest): change nameservers**
   - Vercel gives you nameservers. Paste them into your registrar's
     "Nameservers" setting. Vercel then manages DNS for you.

   **Option B: add records manually**
   - Add an **A record** for `@` → `76.76.21.21` (Vercel shows the exact value).
   - Add a **CNAME** for `www` → `cname.vercel-dns.com`.

4. Wait for it to verify (usually minutes, sometimes up to a few hours). Vercel
   issues a free **SSL certificate** automatically — your site gets `https://`.

---

## Part 5 — Tell the site its own domain (important for SEO)

Once your domain is live, update **one file** so search/social links are correct:

`src/data/site.ts`:

```ts
domain: "usamatransport.com",           // ← your real domain
url: "https://usamatransport.com",      // ← https + your real domain
```

Commit and push (or edit directly on GitHub → it auto-redeploys):

```bash
git add src/data/site.ts
git commit -m "Set production domain"
git push
```

This fixes the sitemap, the Google structured data, and the WhatsApp/Facebook
share card so they all point at your real domain.

---

## Part 6 — Add real photos (recommended before launch)

The site ships with clean branded placeholders, so it already looks complete. To
make it shine, add real photos — see
**[`public/images/README.md`](public/images/README.md)**. The most important one
is **Usama's photo** (`src/data/site.ts` → `images.founder`).

---

## Part 7 — Replace the placeholder testimonials

`src/data/content.ts` has 3 **example** testimonials marked as placeholders.
Replace them with **real** student/parent reviews (with permission) before you
lean on them for marketing. Keep the same shape (`name`, `detail`, `quote`).

---

## Part 8 — Get found on Google (10 minutes, big payoff)

1. Go to **[Google Search Console](https://search.google.com/search-console)**.
2. Add your domain as a property (verify via DNS — Search Console shows how).
3. Submit your sitemap: enter `sitemap.xml` and click **Submit**.
   - Full URL: `https://yourdomain.com/sitemap.xml`
4. Google will start indexing UTS within days. Searching "UTS transport",
   "CUST transport", etc. will begin surfacing the site.

Also: add the website link to the **UTS Instagram bio**
(`@usama_transport_solutions`) and share it in the WhatsApp groups — that drives
the first traffic and helps ranking.

---

## Part 9 — Keeping it running (the easy part)

There's almost nothing to do. But when something *does* change:

| You want to… | Do this |
|--------------|---------|
| Update a phone number, add a route, change a trip | Edit the matching file in `src/data/`, commit & push → auto-deploys |
| Add/replace a photo | Drop it in `public/images/`, update the path, push |
| Change the portal link | `src/data/site.ts` → `portal.url` |
| Nothing changes for months | Do nothing — it keeps running, free, forever |

> **Fees & prices** are never in the code, so term-to-term price changes need
> **no website update at all** — exactly as intended.

---

## 🔒 A note on the security audit warnings

`npm audit` may list warnings in build-time dependencies (`sharp`, `postcss`).
These are transitive tools used only during the build, not code that runs for
visitors, and on Vercel image handling is provided by the platform. **Do not run
`npm audit fix --force`** — it would try to downgrade Next.js and break the site.
The site itself is on a patched, secure version of Next.js.

---

## ✅ Launch checklist

- [ ] PR merged to `main`
- [ ] Deployed on Vercel (live `.vercel.app` URL works)
- [ ] Domain purchased
- [ ] Domain connected in Vercel (https works)
- [ ] `domain` + `url` updated in `src/data/site.ts`
- [ ] Usama's photo added
- [ ] Real testimonials added
- [ ] Sitemap submitted to Google Search Console
- [ ] Website link added to Instagram bio + shared in groups

Once these are ticked, UTS has a professional website that runs itself. 🚍
