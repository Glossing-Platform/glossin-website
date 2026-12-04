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
| `/create` | Creative talent: roles, how it works, certification bonus points, the application (Google Form) |
| `/capture-days` | Planned community capture days at JCCC |
| `/about` | Founder, principles, what GLOSSIN is not, contact |
| `/accessibility`, `/privacy` | Accessibility statement; privacy and children's-safety commitments |

Shared facts (story count, plans, roles, point values, production steps) live in `src/lib/site.ts`.
Every page has an ASL video slot (`src/components/AslVideo.astro`); until a Deaf signer records it,
it shows a labelled placeholder with the English caption.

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

- Record the ASL video for each page (captioned) and set `src`/`captionsSrc` on each `AslVideo`.
- Create the two Google Forms and paste their links.
- Choose a domain (optional); publish the full privacy policy and billing terms.
- Eniola approves all copy. Certification point values are proposed, not final.
