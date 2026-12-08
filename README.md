# Replacement Conservatory Roofs — Guide-Price Lead Funnel

Two-page lead funnel for Replacement Conservatory Roofs (replacementconservatories.co.uk).
Plain HTML/CSS/vanilla JS, bundled with Vite, deployed as a Cloudflare Worker (static assets).

## Pages
| URL | File | Purpose |
| --- | --- | --- |
| `/` | `index.html` | Page 1: opt-in. GHL survey in the hero. No prices. Every button goes to `#form`. |
| `/price-guide` | `price-guide.html` | Page 2: guide-price cards + always-visible GHL calendar (`#calendar`). |
| `/guide-price` | `guide-price.html` | Redirects to `/price-guide`. |
| anything else | `404.html` | Not-found page. |

## Flat structure (no folders)
Everything is at the top level on purpose. GitHub's web upload flattens folders,
which once overwrote the homepage with Page 2. Keep all asset paths relative (`./logo.webp`).

## Commands
```bash
npm install
npm run dev       # local dev; /price-guide and /guide-price work via middleware
npm run build     # outputs to dist/
npm run preview   # preview the built site
npx wrangler deploy
```

## Cloudflare
- Worker name: `replacement-conservatory-roofs-website` (see `wrangler.jsonc`)
- Build command: `npm run build` · Deploy command: `npx wrangler deploy`
- Assets: `./dist`, `html_handling: auto-trailing-slash`, `not_found_handling: 404-page`
- Custom domain: `price-guide.<domain>`

## Placeholders to replace (search for these)
- GHL survey embed: pasted verbatim in `index.html` (survey 89M6yifcUN2kumkGTrdr).
- GHL calendar embed: pasted verbatim in `price-guide.html` (booking yYAn3PHoukzUqntcgQhf).
- `PLACEHOLDER: GUIDE PRICE TIER 1–4` in `price-guide.html`: `£X,XXX – £X,XXX` guide prices.
- `PLACEHOLDER: SALES DATA TIER 1–4` in `price-guide.html`: `X% of our customers…` stats.
- `TRACKING … GOES HERE` in both pages: Meta Pixel / GA4, loaded async.
- In GoHighLevel, set the survey redirect to `https://price-guide.<domain>/price-guide`.

## Rules (don't reintroduce)
- No contact info anywhere: no phone, email, address, `tel:` or `mailto:`.
- Nav: logo + one CTA only. Page 1 CTA "Get Your Free Price Guide" → `#form`. Page 2 CTA "Book My Call" → `#calendar`.
- Page 1: no prices, no links to other pages; every clickable element scrolls to `#form`.
- Footer: logo, name, one-line services description, © year. Plain text, no links, no coverage area.
- Page 2 calendar section is always visible, never hidden or collapsed.
- Accent colour (`#96DEFF`, from the logo) on buttons and badges only.
