# SLS Concepts

Homepage redesign concepts by Shoplift Studio, all in one repo and one Vercel project.

Live: https://sls-concepts.vercel.app (change this if Vercel gives a different address)

## Structure

```
/
├── index.html      Fallback root page (only seen locally; Vercel redirects / to shopliftstudio.com)
├── vercel.json     Root redirect, trailing slashes and noindex
├── README.md
├── louisayy-redesign/
│   ├── index.html  → https://louisayy-redesign.vercel.app/
│   ├── style.css
│   ├── script.js
│   └── images/
└── sharp/
    └── index.html  → /sharp/
```

## Concepts

### LouisAyy Redesign (`louisayy-redesign/`)

- **Live URL:** https://louisayy-redesign.vercel.app/
- **Concept:** Official LouisAyy® merch storefront homepage redesign (`"Giving my two cents when none were requested."`)
- **Files:** `louisayy-redesign/index.html`, `louisayy-redesign/style.css`, `louisayy-redesign/script.js`, and local assets in `louisayy-redesign/images/` (banners, brand logo, and 93 product variant images)
- **Catalog & Pricing:**
  - 4 signature designs: *I Think You Forgot the Caramel...*, *She's Still Got the Dyson Hoover!*, *Who Put Doris in the Forest?!*, and *World's Best Baritone Saxophone*
  - 4 garment variants per design: Adult hoodie (£39), Adult tee (£27), Kids hoodie (£35), Kids tee (£23)
  - Adult sizes `S–3XL`, Kids sizes `XS–XL`, up to 7 colour swatches per design
- **Features:**
  - Announcement bar, sticky header with live product search, and category filter tiles (`All`, `Hoodies`, `T-shirts`, `Kids`)
  - Interactive product cards + mobile product options modal with colour, garment type, and size pickers
  - Slide-out shopping bag drawer with free UK shipping progress bar (£60+ threshold), `localStorage` cart/wishlist persistence, and LouisAyy® Plushie pre-order spotlight
  - Official store banners, brand story section, community social links, FAQ accordion, and newsletter signup

## Add a new concept

1. Create a folder with a short lowercase name, e.g. `client-name/`.
2. Put the page inside it as `index.html`.
3. Keep that client's local images and assets in the same folder.
4. Commit and push. Vercel deploys automatically.
5. Share `https://sls-concepts.vercel.app/client-name/`.

## Before sending a link

- [ ] Checked on phone and desktop
- [ ] All buttons and links work
- [ ] Images and videos load
- [ ] Prices, stock and numbers match the client's live store and channel
- [ ] Footer says it is a concept by Shoplift Studio
- [ ] Demo forms are clearly marked as preview only

## Rules

- Keep this repo private.
- Never list client links on the root page.
- Folder names can be guessed. Add a random ending (`sharp-x7k2`) if that matters.
- Don't rename or delete a folder after its link is sent.
- Remove a concept if the brand owner asks.

## Run locally

```
npx serve .
```
