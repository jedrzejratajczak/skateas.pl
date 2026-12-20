# Akademia Skateboardingu

**[skateas.pl](https://skateas.pl)**: the website of a skateboarding school for kids in Wrocław and Rawicz, Poland.

A fast static site that still feels like skating: chalk doodles that draw themselves as you scroll, polaroid photos with tape, a header board that rides along your scroll progress, and a gallery wall of photos sliding past in 3D.

![Home page](.github/readme/home.webp)

<table>
  <tr>
    <td width="68%"><img src=".github/readme/gallery.webp" alt="Gallery: a tilted wall of moving photos"></td>
    <td><img src=".github/readme/mobile.webp" alt="Home page on a phone"></td>
  </tr>
</table>

## What's inside

**Three runtime dependencies.** `next`, `react`, `react-dom`. No UI kit, no animation library, no form library. Dialogs are built on the native `<dialog>`, motion runs on CSS, and the rest is a few small hooks.

**Motion without JavaScript on the scroll path.**
- CSS scroll-driven animations (`view()` and `scroll()` timelines) for section reveals, stacked cards and the header progress board.
- Hand-drawn SVG doodles that draw themselves on screen with `pathLength` and dash offsets.
- Dialogs enter with `@starting-style` and spring curves.
- Every effect is gated on `prefers-reduced-motion`. With motion off, the site is fully static and the gallery becomes a plain grid.

**React 19 View Transitions.** Pages cross-fade on navigation. A gallery photo morphs into the enlarged view as a shared element. On Back and Forward, React skips view transitions on purpose so the browser can restore the scroll position. The site keeps the exact position and fades the page in instead.

**A gallery that moves.** Five rows of photos slide across a tilted plane, driven by `requestAnimationFrame` with velocity easing. A row brakes smoothly under the pointer instead of snapping to a stop. Tap a photo to open it full screen, then swipe between photos.

**Forms that validate the same way twice.** One schema validates in the browser and again in a Netlify Function, which then sends the e-mail through Resend behind hCaptcha. Errors sit next to their field, and focus moves to the first invalid one. The phone number never appears in the static HTML: it is revealed on click.

**Built to be found.**
- Per-page titles, descriptions and 1200×630 Open Graph images, so links look right on Messenger, Discord, Facebook and X.
- JSON-LD structured data: `SportsActivityLocation`, `Service` with offers and prices, `FAQPage` and breadcrumbs.
- Sitemap and canonical URLs.

**Locked down.**
- Strict Content Security Policy, HSTS, `Referrer-Policy`, `Permissions-Policy` and COOP headers.
- Images are served through Netlify Image CDN.
- Dependencies install under a supply-chain policy: only releases older than 7 days, no install scripts, no trust downgrades between versions.

**Tested.**
- 285 `node:test` tests cover content, forms, e-mail templates, the Netlify Function and components.
- Build tests check every exported page: one `h1`, canonical URL, social preview, valid structured data, no third-party script up front, and a phone number that stays hidden.
- Biome lints and formats, and TypeScript runs in strict mode.

## Stack

| | |
|---|---|
| Framework | Next.js 16 (static export), React 19 |
| Styling | Tailwind CSS 4, design tokens in CSS |
| Language | TypeScript |
| Hosting | Netlify: static files, one Function, Image CDN |
| Forms | hCaptcha, Resend |
| Quality | Biome, `node:test`, `tsc` |

## Running it

Requires Node 24+ and pnpm 12.

```
pnpm install
pnpm dev
```

| Command | What it does |
|---|---|
| `pnpm dev` | development server |
| `pnpm check` | lint, types, build and tests, the same as CI |
| `pnpm build` | static export to `out/` |
| `pnpm test` | tests; the build tests need `out/` |
| `pnpm format` | Biome fixes |

Content lives in `src/content/`: offers, prices, FAQ, locations, photos and documents. Edit it there, not in the components.

The form Function needs `HCAPTCHA_SECRET` and `RESEND_API_KEY` in Netlify.

## Structure

```
src/
  app/          routes, metadata, sitemap, robots
  components/
    layout/     header, mobile menu, footer, page transitions
    ui/         buttons, dialogs, headings, doodles and icons
    forms/      fields, signup and contact forms, hCaptcha
    gallery/    photo wall, lightbox
    documents/  PDF viewer
    sections/   sections shared across pages
    home/       home page sections
  content/      all copy and data
  lib/          validation, e-mail templates, image loader, structured data
  styles/       tokens, motion and view transitions
netlify/functions/emails.mts   form delivery
tests/          mirrors src/ and netlify/
```
