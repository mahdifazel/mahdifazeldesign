# Mahdi Fazel: portfolio

Astro (static output) with GSAP, ScrollTrigger and ScrollSmoother.

## Run it

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # writes dist/
```

Needs Node 22.12 or newer.

## Put it on Vercel

Push the folder to a GitHub repository and import it in Vercel. Vercel detects Astro, so there is nothing to configure.
Or, from this folder: `npx vercel`.

## Change the content

| What | Where |
| --- | --- |
| Projects, filters, home slider | `src/data/projects.ts` |
| The page of each product (`/work/tino/` and so on) | `src/data/cases.ts` |
| The nine brands inside Brand & Social Design | `src/data/brands.ts`, images in `public/img/brand/` |
| Contact links, logos, testimonials, services, FAQ | `src/data/site.ts` |
| Headline and section texts | `src/pages/index.astro`, `src/pages/about.astro` |
| Images and videos | `public/img`, `public/video` |
| Colours, type sizes, spacing | top of `src/styles/global.css` |
| Animations | `src/scripts/main.ts` |

To add a motion project, copy the `dataguard-film` block in `src/data/projects.ts`: motion work has no page, its film
plays in the card (use `youtube:` with the video id instead of `film:` for one that lives on YouTube; it must be Unlisted or
Public). To add a product, copy a block there and one with the same `slug` in `src/data/cases.ts`.
Set `featured: true` to show it in the home slider too.
Cards on the work page show their image whole, in colour. Use a 16:9 image for `card`. The order in this file is the order on the work page and in the home slider.

## Credits

Layout and motion are inspired by jeppesen.dev. The code, mark and wordmark here are original.
Fonts: Clash Grotesk and Author by Indian Type Foundry, through Fontshare.
