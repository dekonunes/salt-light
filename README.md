# Salt & Light Café — Kingston, Tasmania

Multi-preview website built with **Next.js 16 (static export)**, **React 19**, **Tailwind CSS v4**, and **Motion** for **Salt & Light Café** (`17 Denison St, Kingston TAS 7050`).

## Features

- **Original Botanical Coffee-Cup & Lantern Logo** (`src/components/BrandLogo.tsx` & `public/favicon.svg`) crafted specifically for Salt & Light Café in light, botanical, and dark themes.
- **Three Live-Switchable Website Previews** (`PreviewSwitcher.tsx` — also supports `?preview=1|2|3` and keyboard keys `1`, `2`, `3`):
  1. **Sunlit Denison** — Warm oat linen editorial sanctuary
  2. **Morning Lantern** — Airy botanical bento layout
  3. **Roast & Radiance** — Golden-hour espresso craft
- **Custom Café Mouse Cursor** (`public/cursors/cafe-default.svg` & `cafe-pointer.svg`) active on desktop fine-pointer devices, basePath-safe for both local dev and GitHub Pages.
- **Mock Café Menu with Dietary Filters** (`src/data/cafe.ts`) — Brekkie & Brunch, Bagels & Toasties, Botero Coffee & Loose-Leaf Tea, and Little Ones (Kids Play Area), filterable by `GF`, `DF`, `V`, and `Kids`.
- **Official Instagram Embeds** (`src/components/InstagramEmbedSection.tsx`) — Wired to `@saltandlight_cafe_kingston`. To pin specific posts directly into the grid, paste any public `https://www.instagram.com/p/.../` URLs into `INSTAGRAM_POST_URLS` in `src/data/cafe.ts`.
- **Live Hobart Hours Status & Catering Enquiry Drawer** (`LiveStatusBadge` & `CateringDrawer`).

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` (or `?preview=1`, `?preview=2`, `?preview=3`).

## Static Export & GitHub Pages

```bash
npm run build
```

Outputs a static bundle to `./out` with `basePath: "/salt-light"`, deployed automatically via `.github/workflows/deploy.yml`.
