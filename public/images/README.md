# 📸 Add your real photos here

Until you add real photos, the website shows clean **branded placeholders**, so
nothing ever looks broken. To swap in a real photo:

1. Save the image file in this folder (`/public/images/`).
2. Open the matching data file and set the `image` (or `founder`) value to the
   file's path, e.g. `"/images/founder.jpg"`.

Use JPG or WebP, keep files under ~400 KB where possible, and match the shapes below.

| What | Put the path in… | Field | Suggested filename | Best shape |
|------|------------------|-------|--------------------|------------|
| **Usama Khan's photo** | `src/data/site.ts` | `images.founder` | `founder.jpg` | Portrait 4:5 (e.g. 800×1000) |
| Toyota Coaster | `src/data/vehicles.ts` | Coaster `image` | `fleet-coaster.jpg` | Landscape 16:9 |
| Toyota Grand Cabin | `src/data/vehicles.ts` | Grand Cabin `image` | `fleet-grand-cabin.jpg` | Landscape 16:9 |
| Hiace Commuter | `src/data/vehicles.ts` | Hiace `image` | `fleet-hiace.jpg` | Landscape 16:9 |
| Changan Karvaan | `src/data/vehicles.ts` | Karvaan `image` | `fleet-karvaan.jpg` | Landscape 16:9 |
| Trip photos (Hunza, Skardu…) | `src/data/trips.ts` | each `image` | `trip-hunza.jpg` etc. | Landscape 16:10 |

### Example

In `src/data/site.ts`:

```ts
images: {
  founder: "/images/founder.jpg",   // ← was: null
  heroBus: null,
},
```

That's it — save the file and the photo appears on the site. No code changes needed.

> **Logo & favicon** are drawn in code (crisp at any size), so you don't need a
> logo file. If you'd rather use the official UTS logo image, add it here and
> tell your developer to swap the `<Logo />` component for it.
>
> **Social / Google share card** is generated automatically from
> `src/app/opengraph-image.tsx` — no file needed.
