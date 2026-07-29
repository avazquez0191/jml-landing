# JML Connection Inc — Landing Page

Static landing page for JML Connection Inc, a retail store in Miami Lakes, FL
selling clothing, small electronics, and household products.

Plain HTML + CSS with ~25 lines of JS (mobile menu, footer year). No build step,
no dependencies at runtime.

## Structure

```
public/
  index.html    all page content (+ SEO meta and JSON-LD structured data)
  styles.css    all styling
  script.js     mobile nav toggle + copyright year
  404.html      not-found page
  robots.txt    crawler rules + sitemap pointer
  sitemap.xml   page list for Google
  _headers      cache + security headers
scripts/
  set-domain.mjs  rewrites the domain across all files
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

## Getting indexed by Google

The site already ships with everything Google needs on our side:

- `public/robots.txt` — allows all crawlers, points to the sitemap
- `public/sitemap.xml` — lists the page with a `lastmod` date
- JSON-LD `Store` structured data in `index.html` — name, phone, email, and
  postal address, so Google can treat it as a local business
- `<link rel="canonical">`, Open Graph tags, and `max-image-preview:large`

### Step 0 — domain

The live domain is **https://jmlconnection.com** (confirmed serving this site,
apex only — no `www`). All URLs in `sitemap.xml`, `robots.txt`, the canonical
tag, and the JSON-LD already use it, so nothing needs changing.

If the domain ever moves:

```bash
npm run set-domain https://new-domain.com
npm run deploy
```

Then update the `CURRENT` constant at the top of `scripts/set-domain.mjs` so the
script stays usable for the next change.

> Note: `www.jmlconnection.com` does not resolve. Add a proxied `CNAME` for
> `www` → `jmlconnection.com` in Cloudflare plus a redirect to the apex, and
> make sure the Search Console property is the **non-www** `https://` version.

### Step 1 — verify ownership in Google Search Console

1. Go to <https://search.google.com/search-console> and sign in.
2. Add a property → choose **URL prefix** → enter the full site URL.
3. Pick a verification method:
   - **HTML file** (simplest here): download the `google<hash>.html` file Google
     gives you, drop it into `public/` unchanged, run `npm run deploy`, confirm
     it loads at `https://your-domain.com/google<hash>.html`, then click Verify.
   - **HTML tag**: copy the `<meta name="google-site-verification" ...>` tag and
     paste it into `index.html` at the commented placeholder in `<head>`,
     then deploy and click Verify.

   Leave the file or tag in place permanently — removing it un-verifies you.

### Step 2 — submit the sitemap

In Search Console → **Indexing** → **Sitemaps**.

This property is a **Domain property** (`jmlconnection.com`, DNS-verified, shown
with a globe icon). Domain properties require the **full URL**:

```
https://jmlconnection.com/sitemap.xml
```

Entering just `sitemap.xml` there fails with "Invalid sitemap address / Please
enter a valid path to a sitemap in your site". The bare-path form applies only
to **URL-prefix** properties, where the domain is shown as fixed grey text
before the input.

Status should move to "Success" showing 1 discovered URL. A fresh submission
often sits on **"Couldn't fetch"** for 1–3 days before being processed — that is
usually a queue state, not an error. Confirm with **URL inspection → Test live
URL** on the homepage, which fetches from Google's own infrastructure.

If it is still "Couldn't fetch" after a few days, the cause is most likely
Cloudflare blocking Googlebot by IP:

- **Security → Bots → Bot Fight Mode** — turn off (challenges Googlebot)
- **Security → WAF** — check custom rules and country blocks
- **Security → Settings** — Security Level must not be "I'm Under Attack"

### Step 3 — request indexing

Search Console → **URL Inspection** → paste the homepage URL → **Request
Indexing**. This usually gets the page crawled in hours to a few days rather
than weeks.

### Step 4 — create a Google Business Profile

For a physical store this matters **more than the website** for local searches
like "clothing store Miami Lakes" — it's what puts you on Google Maps and in the
local results box. Register at <https://business.google.com> using the exact same
name, phone, and address as the site, then verify (usually by postcard). Keep the
details character-for-character identical to the JSON-LD in `index.html`.

### Checking it worked

Search `site:your-domain.com` in Google. Nothing on day one is normal — new
domains typically take a few days to a couple of weeks. Test the structured data
at <https://search.google.com/test/rich-results>.

### Worth adding later

- **Opening hours** in the JSON-LD (`openingHoursSpecification`) once they're
  set — Google shows these directly in results.
- **`geo` coordinates** for the store, omitted here rather than guessed.
- More pages (a product or hours page) → add a `<url>` block to `sitemap.xml`
  for each.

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
