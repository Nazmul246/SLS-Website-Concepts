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
│   └── index.html  → https://louisayy-redesign.vercel.app/
└── sharp/
    └── index.html  → /sharp/
```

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
