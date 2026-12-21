# Trishulya Defence Dynamics website

Static website: Astro, TypeScript, Tailwind CSS, GSAP (with ScrollTrigger), SVG and Lucide icons.

## Run it
Needs Node.js 22.23.4 or newer (https://nodejs.org). In this folder:

    npm install
    npm run dev        # http://localhost:4321
    npm run check      # type check
    npm run build      # production files in dist/
    npm run preview    # serve the built files

`npm audit` currently reports moderate advisories in a tool Astro uses to build (svgo). Do not run
`npm audit fix --force`: it downgrades Astro and breaks the project. Update Astro when a fixed release is out.

## Before going live
1. **Domain:** set `site` in `astro.config.mjs` (or build with `SITE_URL=https://yourdomain.in`). Canonical links, the sitemap, robots.txt and social previews use it. It is currently `https://www.example.com`.
2. **Company facts:** add `address`, `cin`, `founded` in `src/data/site.ts`. Empty fields are hidden.
3. **Approve wording:** the old website had no vision, mission or core values. The text in `src/data/content.ts` is condensed from its statements.
4. **Check titles:** both Ankita Das and Ankita Rajak are listed as CEO, as in the old website.
5. **Check claims:** the service descriptions and "We reply to every serious enquiry" are carried over from the old website. No certification is claimed as held by the company.

## Update content
- Contact details and menu: `src/data/site.ts`
- Capabilities, services, approach, standards, vision: `src/data/content.ts`
- Headline: `src/components/Hero.astro`. Page text: `src/pages/`
- Colours and fonts: `@theme` block in `src/styles/global.css`

## Replace images
The illustrations in `public/images/` are original line drawings, not photographs of company products.
To use approved photos, save them as WebP or AVIF (about 1280 x 840) in `public/images/` and change the
`image` and `alt` values in `src/data/content.ts`, `src/pages/technology.astro` and `src/pages/index.astro`.

Logo files: `public/images/logo-mark.webp`, `logo-full.webp`. The animated mark is a vector trace in
`src/data/mark.ts`; if you have the designer's original SVG, paste its paths there.
`public/logo.svg`, the favicon, `og.png` and `apple-touch-icon.png` are static copies to replace too.

## Connect the contact form
No backend is configured, so the form only opens a draft in the visitor's email app.
To receive submissions, create a form with a service such as Formspree and set
`formEndpoint: 'https://formspree.io/f/yourid'` in `src/data/site.ts`. Rebuild, then send a test enquiry.

## Google Maps
Once the address is verified, set `address` and `mapEmbedUrl` (Google Maps > Share > Embed a map,
copy only the `src` URL) in `src/data/site.ts`.

## Intro animation
Plays once per browser session, about 2.8 seconds, skippable by click or key. It is off for visitors
who prefer reduced motion. To replay while testing, open a new tab or clear session storage.
Timing is in `src/scripts/animations.ts`.

## Deploy
Upload `dist/` to any static host (Netlify, Vercel, Cloudflare Pages or ordinary web hosting),
at the root of the domain.
