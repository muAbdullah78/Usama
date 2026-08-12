# How to update the UTS website

**You do not need a developer, a password, a database, or any monthly subscription to change this website.**

Everything you can change lives in a few plain text files inside your own GitHub account. When you
change one and press **Commit changes**, the website rebuilds itself and goes live **about 60–90 seconds later**.

You can do all of this from your **phone's browser**. Nothing here needs a laptop.

---

## The golden rules

1. **You cannot break the website.** If you make a typo that the computer can't understand, the update
   simply doesn't publish — and the site that's currently live stays exactly as it is. You'll get an
   email saying the update failed. Nothing goes offline. Fix the typo, commit again, done.
2. **Don't delete the commas** at the end of lines, or the `{` `}` brackets. Change the words and
   numbers *between* the quote marks.
3. **After every change, wait ~90 seconds and then refresh the website** to see it.
4. If something looks wrong, see [Undoing a mistake](#undoing-a-mistake) at the bottom. Every change is
   saved forever and can be reversed in three clicks.

---

## Where everything lives

| What you want to change | The file to open |
| --- | --- |
| **Any price** | `src/data/pricing.ts` |
| Vehicles, their descriptions and photos | `src/data/vehicles.ts` |
| Universities, academies, corporate clients | `src/data/institutions.ts` |
| Services (university transport, rent a car…) | `src/data/services.ts` |
| Phone numbers, email, social links, company info | `src/data/site.ts` |
| Route stops | `src/data/routes.ts` |
| Trips & tours | `src/data/trips.ts` |
| Photos | the `public/images/` folder |

---

## Recipe 1 — Change a price

**Example: the Coaster goes from PKR 18,000 to PKR 20,000 per day.**

1. Go to your repository on **github.com**.
2. Click the folders: `src` → `data` → then click **`pricing.ts`**.
3. Click the **pencil icon** (✏️) at the top right.
4. Find this line:
   ```
   "toyota-coaster": 18000,
   ```
5. Change `18000` to `20000`. **No commas, no spaces, no "PKR"** — just the number.
6. While you're there, update the date near the top so customers know rates are current:
   ```
   export const pricesUpdated = "August 2026";
   ```
7. Scroll down, click the green **Commit changes** button, then **Commit changes** again.
8. Wait ~90 seconds and refresh the website. Done.

> **To hide a price** instead of changing it, put `null` (no quote marks):
> `"suzuki-every": null,` → the website shows **"Contact for rate"**.

> **To hide every price on the whole website at once**, open the same file and change
> `export const showPrices = true;` to `false`. Change it back any time.

---

## Recipe 2 — Add a photo of a vehicle

Photos are two steps: upload the picture, then point the vehicle at it.

**Step A — upload the picture**

1. On github.com, open the folders `public` → `images` → `fleet`.
2. Click **Add file** → **Upload files**.
3. Drag your photo in (or pick it from your phone).
4. Click **Commit changes**.

**Before you upload — three things that matter:**
- Name the file in **lowercase with dashes**, e.g. `toyota-coaster.jpg`.
  (`Toyota Coaster.JPG` will not work — capital letters and spaces break the link.)
- Use **.jpg** or **.png**. iPhone `.HEIC` photos will not display — in your iPhone go to
  *Settings → Camera → Formats → Most Compatible* first, or share the photo to yourself on WhatsApp
  and save it back, which converts it to .jpg.
- Keep photos **under about 500 KB**. Huge photos make the site slow to load, and they can never be
  fully deleted afterwards.

**Step B — point the vehicle at the photo**

1. Open `src` → `data` → **`vehicles.ts`**, click the pencil (✏️).
2. Find the vehicle and its `image:` line:
   ```
   image: null, // e.g. "/images/fleet/toyota-coaster.jpg"
   ```
3. Change it to:
   ```
   image: "/images/fleet/toyota-coaster.jpg",
   ```
   Keep the quote marks and the comma. The path always starts with `/images/`.
4. **Commit changes**.

Until you do this, the website shows a clean branded placeholder — it never looks broken.

---

## Recipe 3 — Fill in the academy's name

The Islamabad academy is on the site already, showing a temporary name.

1. Open `src` → `data` → **`institutions.ts`**.
2. Find this line (it's in the block marked with ✏️):
   ```
   name: "", // ← type the real academy name here
   ```
3. Type the real name between the quote marks:
   ```
   name: "Example Academy Islamabad",
   ```
4. **Commit changes**.

That single edit updates the card, the page title, the heading and the sitemap automatically.

---

## Recipe 4 — Add a new university, school or client

1. Open `src` → `data` → **`institutions.ts`**.
2. Copy one whole block — everything from a `{` down to its matching `},`.
3. Paste it below, and edit the text inside.
4. Change `slug` to something short, lowercase, with dashes (e.g. `"bahria-university"`).
   This becomes its web address: `yoursite.com/pick-and-drop/bahria-university`.
5. **Commit changes.**

It automatically gets its own page, appears in the Pick & Drop list, and is added to Google's sitemap.
**No other file needs to be touched.**

> To temporarily hide a client without deleting it, change `published: true` to `published: false`.

---

## Recipe 5 — Change a phone number or email

1. Open `src` → `data` → **`site.ts`**.
2. Find the `contact` section. Note there are **two** formats for each number and you should update both:
   - `phoneDisplay` — how it *looks* on screen: `"0323 0531022"`
   - `phoneRaw` — what happens when someone *taps* it: `"+923230531022"` (no spaces, with `+92`)
   - `whatsappRaw` — for WhatsApp links: `"923230531022"` (no `+`, no spaces)
3. **Commit changes.**

---

## Recipe 6 — Edit any wording on the site

Almost all headings and descriptions are in the data files listed in the table above. Open the file,
find the sentence between the quote marks, and rewrite it. If you can see the text in quotes, you can
change it.

If you can't find a piece of text, use GitHub's search: press the **`/`** key on the repository page
and type a few words of the sentence you're looking for.

---

## Undoing a mistake

Every version of every file is saved forever. To go back:

1. Open the file you changed.
2. Click **History** (top right of the file).
3. Click the change you want to undo.
4. Click the **`...`** menu → **Revert**.
5. **Commit changes.**

The website goes back to how it was, about 90 seconds later.

---

## If an update doesn't appear

1. **Wait a full 2 minutes** and hard-refresh (on a phone: close the tab and reopen it).
2. Check your email — if the build failed you'll have a message from your hosting provider.
3. The usual cause is a missing comma, a missing quote mark, or a deleted bracket. Open the file's
   **History**, compare against the previous version, and put back what's missing.
4. If you're stuck, **Revert** the change (see above). The site returns to a working state immediately.

---

## Two things to protect

1. **Your GitHub account is the website.** Turn on two-factor authentication, and **print the recovery
   codes and keep them somewhere physical.** Losing access to this account is the only problem that
   can't be undone.
2. **Add a second person** (e.g. the General Manager) as a collaborator on the repository, so the
   business is never one phone away from being unable to update its own website.

---

## What this website deliberately does *not* have

There is **no database and no admin login** — on purpose.

Free databases (Supabase, Firebase and similar) pause themselves after about a week of inactivity and
delete data after a few months. That would mean a website that breaks while you're not looking. By
keeping all your content as files in your own GitHub account, there is nothing to expire, nothing to
pay for monthly, and nothing that can be switched off. The website stays live indefinitely.

The trade-off is that updates take about 90 seconds instead of being instant. For a business whose
prices change a few times a year, that is a very good trade.
