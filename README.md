# GLOSSIN website

The public site for GLOSSIN: reading for hearing and Deaf families, with every story signed in ASL by a
Deaf storyteller. Static pages built with [Astro](https://astro.build) and TypeScript; JavaScript runs
only for the phone menu.

**Live:** https://glossing-platform.github.io/glossin-website/ (GitHub Pages, deployed by
`.github/workflows/deploy.yml` on every push to `main`).

## Pages

| Path | What it's for |
| --- | --- |
| `/` | What GLOSSIN is, the two ways in (Deaf and hearing families), how it works |
| `/families` | What a child does, what grown-ups see, safety |
| `/plans` | Free, Review ($10/month), Review + Live ($20/month); invitation request |
| `/publishers` | ASL editions: the nine production steps, rights, contact |
| `/revive-learning` | Revive Learning, the parent company: brands, the workbook loop, booklets, teaching, family quotes, free evaluation |
| `/revive-learning/booklets` | Sight-word booklets ($5.99), order form and the free sight-word check |
| `/symbols` | The GLOSSIN symbol library: 44 symbols, the four rules, a feedback link |
| `/create` | Creative talent: roles, how it works, certification bonus points, the application (Google Form) |
| `/capture-days` | Planned community capture days at JCCC |
| `/about` | Founder, principles, what GLOSSIN is not, contact |
| `/accessibility`, `/privacy` | Accessibility statement; privacy and children's-safety commitments |

Shared facts (story count, plans, roles, point values, production steps) live in `src/lib/site.ts`.
The site speaks as GLOSSIN; it doesn't name individuals.

## Design and the signing overlay

The look comes from the getnclusive.com design (founder's choice, 2026-12-03): `src/styles/site.css`
is that stylesheet, with Onest and Fraunces fonts self-hosted in `src/fonts` (SIL Open Font Licence,
licence files beside them). GLOSSIN additions are in `src/styles/glossin.css`. No Nclusive copy,
photos, logos or videos are used.

The signing overlay (the "Ask in ASL" bubble on every page and the framed video in each hero) is GLOSSIN
tech for every digital book and page. As each signed video is recorded, fill `SIGNED_VIDEOS` in
`src/lib/site.ts` with each MP4, WebVTT captions and poster (files in `public/video/`). Until then each
slot shows a labelled stand-in with the English it will sign.

## Run it

```bash
npm install
npm run dev      # http://localhost:4321/glossin-website/
npm test         # site facts and link helper
npm run build    # type-check, then build static files into dist/
```

Astro telemetry is turned off in the scripts.

## Forms

The application and contact forms are Google Forms (founder decision, 2026-12-03). Paste their share
links into `GOOGLE_FORMS` in `src/lib/site.ts`; until then the buttons say the form opens soon. The
questions to create are in [`docs/GOOGLE_FORMS.md`](docs/GOOGLE_FORMS.md).

## Hosting

GitHub Pages serves the site under `/glossin-website/`, so internal links go through `u()` in
`src/lib/url.ts`. With a custom domain later, set `GLOSSIN_SITE_URL` and `GLOSSIN_BASE=/` in the
workflow and add the domain in the repository's Pages settings.

## Before launch

- Record the welcome and page videos (captioned) and add them to `SIGNED_VIDEOS`.
- Create the two Google Forms and paste their links.
- Choose a domain (optional); publish the full privacy policy and billing terms.
- Approve all copy. Certification point values are proposed, not final.
