# Hausen Developments landing page

Marketing site for Hausen Developments, built with Next.js 16 (App Router), JavaScript and Tailwind CSS 4.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
```

Other scripts: `npm run build`, `npm start`, `npm run lint`.

## Configuration

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Live domain, e.g. `https://example.com`. Used for share images, canonical URL, `robots.txt` and `sitemap.xml`. Set it in the hosting provider before going live. |
| `ENQUIRY_WEBHOOK_URL` | Server-only URL that receives enquiry form submissions as JSON (for example a CRM, Power Automate or Zapier webhook). Until it is set, the form shows visitors the email and phone number instead. Keep it secret: set it in the hosting provider, never in code. |

## Project structure

```
src/
  app/            layout, page, icons, share image, robots.js, sitemap.js
  components/     Header.js, Hero.js
  fonts/          WOFF2 web fonts (loaded with next/font/local)
  fonts/source/   original font files (masters, not served)
  lib/site.js     site name, description and URL
public/images/    background and logo
```

## Brand

- Fonts: Mangabird Sans (body), Andasia (script headings via `font-script`), Perfecto Calligraphy (`font-perfecto`, optional).
- Colours: forest `#0b2017`, gold `#b39a64`, gold light `#d4bd8a`.
- Page width: use the `container-site` utility for full-width rows (max 1920px with responsive side padding).

## Licences

Andasia and Perfecto Calligraphy are personal-use versions. Buy commercial licences before launch.
