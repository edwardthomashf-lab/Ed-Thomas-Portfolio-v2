# Edward Thomas · Portfolio

**Live site: [edwardthomas.dev](https://edwardthomas.dev)**

[![Edward Thomas, Senior Frontend Engineer](public/og.png)](https://edwardthomas.dev)

I'm a senior frontend engineer. I spent ten years at Ford, most recently owning
Ford Europe's React component libraries, and I now build sites for clients.
This repo is the source of my portfolio. If you've come here from the site,
this page explains how it's put together and which parts are worth reading.

[CV (PDF)](https://edwardthomas.dev/edward-thomas-cv.pdf) ·
[LinkedIn](https://www.linkedin.com/in/edwardandrewthomas/) ·
[hello@edwardthomas.dev](mailto:hello@edwardthomas.dev)

## At a glance

- **Stack:** Astro (static output), TypeScript, SCSS, WebGL2, Lenis. No UI framework.
- **Hosting:** Netlify, deployed from `main`.
- **Size:** one page, two runtime dependencies (Astro and Lenis). Everything
  else is hand-written.
- **Accessibility:** built to WCAG 2.2 AA and checked with axe-core in every
  theme, with images on and off, and with each project overlay open.
- **Motion:** every effect can be switched off from the header, and the site
  follows `prefers-reduced-motion` until you choose otherwise.

## Worth a look

If you only have a few minutes, these are the parts I'd point you to.

| File | What it shows |
| --- | --- |
| [`src/scripts/flow/water.ts`](src/scripts/flow/water.ts) | A small WebGL2 renderer that redraws the work thumbnails as water. The DOM keeps control of layout, focus and clicks; the canvas only draws on top. Without WebGL2 it falls back to a CSS highlight. |
| [`src/scripts/accent.ts`](src/scripts/accent.ts) | The custom theme. Pick any colour and it works out an accent pair and ink colours in OKLCH, solved to 3:1 and 4.5:1 contrast so the page stays readable. |
| [`src/scripts/picker.ts`](src/scripts/picker.ts) | A colour picker built from scratch so it looks the same in every browser. The colour area is a keyboard slider and the hue strip is a native range input. |
| [`src/scripts/flow/overlay.ts`](src/scripts/flow/overlay.ts) | Project overlays on a native `<dialog>`. The screenshot morphs into place with a view transition, and focus returns to the card that opened it. |
| [`src/scripts/motion/ticker.ts`](src/scripts/motion/ticker.ts) | One `requestAnimationFrame` loop that every animation subscribes to, so scroll, parallax and the water stay in step. |
| [`src/components/Work.astro`](src/components/Work.astro) | The work index: a lead project beside the client sites and internal tooling, at equal total height, using a stretched-link pattern so it lays out the same in Safari. |

## How it's organised

All the copy lives in two TypeScript files, so changing the content never
means touching a component.

| Path | What |
| --- | --- |
| `src/content/site.ts` | Name, facts, about, experience, capabilities and contact details |
| `src/content/projects.ts` | The work entries: copy, stack, links, screenshots, brand colours, and the internal tools |
| `src/components/` | Header, Hero, Work, ProjectDialog, About, Contact and StatusBar |
| `src/styles/_tokens.scss` | Design tokens and the light, dark and custom palettes |
| `src/styles/global.scss` | Fonts, base styles, reveals, text mode and view transitions |
| `src/scripts/settings.ts` | Theme, motion and image settings, saved in `localStorage` and applied before first paint |
| `src/scripts/motion/` | The ticker, Lenis smooth scroll and the `data-speed` parallax |
| `src/scripts/flow/` | The work index, the water renderer and the project overlay |
| `src/scripts/about.ts` | The scroll-inked statement, experience card and capabilities marquee |
| `src/scripts/cursor.ts` | The custom cursor and text glow |
| `scripts/` | Build helpers: screenshot cropping and the social share image |

## Settings in the header

- **Theme:** light, dark, or any custom colour. Each one swaps CSS tokens on
  `<html>`, with a circular wipe between them.
- **Images:** turns screenshots off and shows each project's brand colour instead.
- **Motion:** turns off smooth scrolling, parallax, the water and the marquee.

## Running it locally

```sh
nvm use            # Node 22 (see .nvmrc)
npm install
npm run dev        # http://localhost:4321
npm run build      # type check, then static build into dist/
npm run preview    # serve dist/ locally
```

To replace a screenshot, put a 1440×900 capture in `media-source/` (not
committed) and run `npm run images`. Astro builds the AVIF and WebP sizes.

## Contact

I'm open to permanent, contract and freelance frontend work. Email
[hello@edwardthomas.dev](mailto:hello@edwardthomas.dev) or find me on
[LinkedIn](https://www.linkedin.com/in/edwardandrewthomas/).

The code is here to read. The copy, photos and project screenshots are mine or
my clients', so please don't reuse them.
