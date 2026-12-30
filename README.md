# BIZCOON — Interactive India Map Section

React + Vite, frontend only. No backend.

## Run
Images are stored with Git LFS. Install Git LFS before cloning, then run `git lfs pull` in the repository after cloning and before starting or building the site. Use `git clone` rather than a source ZIP so Git LFS can download the image data.

```bash
git lfs install   # once per machine
git lfs pull
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Replace the logos
Drop your real files into `public/images/` using these exact names (currently placeholders):
- `bizcoon-logo.png` — circular logo, top-left (path is `LOGO_SRC` in `src/components/HeaderLogo.jsx`)
- `bizcoon-brand-logo.png` — BIZCOON / Alpesh Patel artwork (path is in `src/data/stateContent.js`)

## Customise state content
Edit `src/data/stateContent.js`. `defaults` applies to all states; add per-state overrides under `states`, keyed by state name (e.g. `"Tamil Nadu"`). Fields: `headingLead`, `headingTrail`, `brandLogo`, `brandLogoAlt`.

## Map data
`src/assets/indiaMapData.js` holds 36 real state/UT SVG paths (id, name, path) taken from the MIT-licensed
[`@svg-maps/india`](https://www.npmjs.com/package/@svg-maps/india) package (licence in `src/assets/INDIA-MAP-LICENSE.md`).
`src/assets/india-map.svg` is the same map as a plain SVG. To swap in a different map, keep the same
`{ viewBox, locations: [{ id, name, path }] }` shape.

Notes: Ladakh is part of "Jammu and Kashmir" in this dataset, and Daman & Diu / Dadra & Nagar Haveli are separate regions. Check boundaries against your own requirements before publishing.

## Horizontal pages
`src/App.jsx` lists the pages: the India map is the un-numbered start screen (`numbered: false`, no button), and the Owner profile is page 01. Mouse wheel, trackpad, arrow keys, touch swipe
and the 01..N buttons (top-right) move between them. The 01..N buttons appear once you leave the start screen. Add an entry to the `pages` array to add another page; the
buttons update automatically. On small screens a page that is taller than the screen scrolls vertically first.

## Owner profile page
Content: `src/data/ownerProfile.js`. Images (all plain `<img>` tags, currently placeholders) live in `public/images/owner/`
plus `public/images/bizcoonlogo.png`:
- `alpesh-portrait.png` — transparent cut-out works best (sits on the red circle)
- `story-1.jpg`, `story-3.jpg` — layout 1 (points 01 and 03)
- `recog-1..3.jpg` — layout 2 (point 02); each is also used for its small circle
- `journey-1..4.jpg` — layout 3 (point 04); the four dots on the right line switch between them
Texts marked `(placeholder)` in the data file are neutral filler to replace.

## Page 02 — Arizon (4 layouts)
Page 02 has four layouts that slide sideways. Mouse wheel / trackpad, arrow keys, swipes, the **Business At Glance** button
and the red dots on the right edge all move between them; after the last layout, scrolling continues to the next page.
Content: `src/data/arizonProfile.js`. Every image is a plain `<img>`; swap the placeholder files in `public/images/arizon/`:
- `arizon-logo.png` (transparent PNG), `emblem.png`, `alpesh-office.jpg` (layout 1, cut into the blob shape)
- `eco-*.jpg` — the 4 ecosystem tiles (layout 3)
- `timeline/m1..m9.jpg` — the image circles on the curve (layout 4)
- `timeline/m{n}-{1..3}.jpg` — the 3 red image circles shown for milestone n

Layout 3 map: pin, label and leader positions for Rajasthan, Gujarat, Uttar Pradesh and Tamil Nadu are in `presence`
(coordinates are in map units). Click a state or its label to highlight it; hover any state to see its name.
Layout 4: click a circle on the curve to load that milestone's year, title and text; click a red circle to show that
moment's text. Add or remove milestones in the `milestones` array (the curve spots are in `ArizonStoryStage.jsx`, `SPOTS`).
Text, years and titles marked `(placeholder)` are filler to replace. Icons come from `lucide-react`.

## Page 03 — Products (2 layouts)
Layout 1: Arizon logo (`<img>`) with the Problem / Solution circles. Layout 2: a ring of 6 small product circles around a big
centre image. Click a small circle and the whole right side (name, code, text, banner) changes to that product.
The 4 small circles on the right edge each hold an item: click one and it **replaces** the product name, code, text and
banner with the item's own; click it again to go back. Switching product clears the selection.
Content: `src/data/productProfile.js`. Put images in `public/images/product/` and type the filename in the matching field, for example `image: "product1.png"` or `banner: "product1-banner.png"`. The code adds `/images/product/` automatically. Each product has `image` (centre), `thumb` (ring circle), and `banner`; each item has its own `thumb` and `banner`. Set each product's `adsUrl` for the "Click to see ads" link.
Styles: `src/styles/ProductSection.css` (`prod-` classes). The right-edge dots on pages 02 and 03 share
`src/components/StageIndicator.jsx`. `StageDots.jsx` / `StageDots.css` are an older, unused copy of the same idea.

## Page 06 — Leadership (2 layouts) + closing screen
Content: `src/data/leadershipProfile.js`. All images are plain `<img>` tags; swap the placeholders in `public/images/leadership/`:
- `founder-standing.png` — the man on the red strip (layout 1). Transparent PNG, bottom-aligned, centred on the strip.
- `quote-mark.svg`, `head-bulb.svg` — the pink quote mark and the head-with-bulb line art (layout 1, right side).
- `founder-about.jpg` — "About Me" portrait (layout 2, left).
- `story-1..6.jpg` — banner (centre) and small thumbnail (right list) for each story.
- `crescent-mark.svg` — the Bizcoon mark used on the closing screen.

Layout 1: the four small dash buttons under the text each open the articles page (layout 2) at their own story (dash 1 → story 1, and so on).
Layout 2 (articles) opens **only** from those dash buttons: scrolling, arrow keys and swipes forward from layout 1 go straight to the closing screen (`linkOnly: true` on the page in `App.jsx`). Going back from layout 2 returns to layout 1. Inside layout 2, click a story under **Recent Stories** to swap the centre banner and text (`stories` array; add or remove entries freely).
Set the real social links in `about.socials` (each `href` is a `#` placeholder).
After page 06, scrolling continues to the red closing screen (`ClosingSection`, un-numbered, so the 01..06 buttons hide there).
Texts marked `(placeholder)` in the data file are filler to replace.
