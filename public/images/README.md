# Photos folder

Drop photos in here and the website will use them. Until a real photo is added, the site shows a
clean branded placeholder — **nothing ever looks broken**, so there is no rush.

Full step-by-step instructions (with the exact lines to edit) are in **`CONTENT-GUIDE.md`** in the
project root.

## Folder layout

```
public/images/
├── fleet/          vehicle photos          → vehicles.ts     (image: "/images/fleet/....jpg")
├── institutions/   university logos/photos → institutions.ts (logo:  "/images/institutions/....png")
├── trips/          destination photos      → trips.ts        (image: "/images/trips/....jpg")
└── team/           Usama, Akash, drivers   → site.ts         (images.founder, images.officeTeam)
```

## Before you upload — 3 rules

| Rule | Why |
| --- | --- |
| **Lowercase names with dashes**: `toyota-coaster.jpg` | `Toyota Coaster.JPG` will 404 in production — capitals and spaces break the link |
| **`.jpg` or `.png` only** — never `.HEIC` | iPhone HEIC photos will not display in a browser. Set *Settings → Camera → Formats → Most Compatible*, or send the photo to yourself on WhatsApp and save it back |
| **Under ~500 KB, max ~1600px wide** | Large photos make the site slow — and once uploaded they stay in the project's history permanently |

## Suggested filenames

**Fleet** (`fleet/`) — these match the vehicles already in `vehicles.ts`:

| File | Vehicle |
| --- | --- |
| `toyota-coaster.jpg` | Toyota Coaster — 30 seater |
| `toyota-grand-cabin.jpg` | Toyota Grand Cabin — 12/14/16 seater |
| `hiace-commuter.jpg` | Hiace Commuter — 12/14/16 seater |
| `changan-karvaan.jpg` | Changan Karvaan — 7 seater |
| `suzuki-every.jpg` | Suzuki Every — 6/7 seater |

**Institutions** (`institutions/`) — `cust.png`, `muslim-youth-university.png`,
`university-of-rawalpindi.png`, and the academy's logo once its name is confirmed.

**Team** (`team/`) — `usama-khan.jpg` (Founder & CEO), `akash-ahmad.jpg` (General Manager).

**Hero** — the fleet line-up photo (the row of CUST Coasters) makes an excellent homepage hero.
Save it as `fleet/fleet-lineup.jpg` and set `images.heroFleet` in `src/data/site.ts` to
`"/images/fleet/fleet-lineup.jpg"`.

## Good photos to send

- Each vehicle, photographed **outside, side-on, in daylight**, ideally clean and empty
- One or two **interior** shots showing the seats
- The **fleet lined up** together (great for the homepage)
- **Usama Khan** and **Akash Ahmad** portraits for the About page
- Drivers in uniform, students boarding, a trip to the northern areas
