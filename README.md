# JML Connection Inc — Landing Page

Static landing page for JML Connection Inc, a retail store in Miami Lakes, FL
selling clothing, small electronics, and household products.

Plain HTML + CSS with ~25 lines of JS (mobile menu, footer year). No build step,
no dependencies at runtime.

## Structure

```
public/
  index.html    all page content
  styles.css    all styling
  script.js     mobile nav toggle + copyright year
  404.html      not-found page
  _headers      cache + security headers
wrangler.toml   Cloudflare Worker config (assets-only)
```

## Local preview

Either open `public/index.html` in a browser, or run it the way Cloudflare will:

```bash
npm install
npm run dev        # http://localhost:8787
```

## Deploy to Cloudflare

```bash
npx wrangler login   # once
npm run deploy
```

This publishes an assets-only Worker (no server code) at
`jml-landing.<your-subdomain>.workers.dev`. To use a custom domain, add it in the
Cloudflare dashboard under the Worker's **Settings → Domains & Routes**, then
update the `<link rel="canonical">` URL in `index.html`.

## Content to review before going live

- **Banner images** are hotlinked from Unsplash as placeholders. Replace the
  `images.unsplash.com` URLs in `index.html` with real photos of the store —
  drop them in `public/` and point the `src` attributes at them.
- **Store hours** are shown as "Open Monday–Saturday · Please call to confirm"
  because exact hours weren't specified. Edit the last contact card in
  `index.html` once they're set.
- **Product bullet lists** under each category are representative examples;
  adjust them to match actual inventory.

## Contact details used

- Phone: (786) 440-5482
- Email: jml.office.01@workmail.com
- Address: 5680 NW 163rd St, Miami Lakes, FL 33014
