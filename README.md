# The Amigos Project — marketing website

A fast, lightweight static site for [The Amigos Project](https://amigoseducation.nl), built with [Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com).

- Hybrid layout: single-page hero with About / Our work / Our Team / Our Mission as scroll sections, plus separate pages for Contact and Gallery.
- All editable text lives in **one file**: [`src/content/site.ts`](src/content/site.ts).
- Working contact form via PHP, deployable to the existing DirectAdmin host.
- Zero client-side JavaScript framework — Astro ships static HTML/CSS by default.

## Quick start

```bash
npm install
npm run dev
```

Then open <http://localhost:4321>.

> **Contact form in dev**: the production form posts to `/contact.php`, which
> needs the PHP runtime on the host. Locally, a small Vite plugin
> (`scripts/dev-contact-plugin.mjs`) simulates it: form submissions are
> validated, logged to your terminal, and you'll see the success banner.
> Real email delivery only happens on the production host.

## Common tasks

| Task                          | Where to go                                                   |
| ----------------------------- | ------------------------------------------------------------- |
| Change any text on the site   | [`src/content/site.ts`](src/content/site.ts)                  |
| Replace the logo or photos    | drop a file into `public/images/` (see [`public/images/README.md`](public/images/README.md)) |
| Tweak colors or fonts         | [`tailwind.config.mjs`](tailwind.config.mjs)                  |
| Adjust a section's layout     | the matching `*.astro` file in `src/components/`              |
| Edit the contact form fields  | [`src/components/ContactForm.astro`](src/components/ContactForm.astro) and the `contact.form` block in `site.ts` |
| Change where contact email goes | `$TO_EMAIL` near the top of [`server/contact.php`](server/contact.php) |
| Deploy to amigoseducation.nl  | see [`DEPLOY.md`](DEPLOY.md)                                  |

## Project structure

```
.
├── public/                # Files copied as-is into the built site
│   ├── images/            # Logo, team photos, founding-story photo
│   ├── .htaccess          # Apache config (gzip, caching, headers)
│   ├── favicon.svg
│   └── robots.txt
├── server/
│   └── contact.php        # PHP mail handler — copied into dist/ post-build
├── src/
│   ├── content/site.ts    # ← All editable text (start here)
│   ├── layouts/           # Page shell (head, nav, footer)
│   ├── components/        # Section building blocks
│   ├── pages/             # Routes: /, /contact/, /gallery/, /404
│   └── styles/global.css  # Tailwind base, components, utilities
├── scripts/
│   ├── generate-placeholders.mjs   # Re-create placeholder images
│   ├── copy-server-files.mjs       # Postbuild: copy server/* into dist/
│   └── dev-contact-plugin.mjs      # Vite plugin: simulate contact.php in dev
├── astro.config.mjs
├── tailwind.config.mjs
├── tsconfig.json
└── DEPLOY.md
```

## Editing content

Open [`src/content/site.ts`](src/content/site.ts). It's a single file containing every piece of text on every page, with friendly comments at the top.

To change a paragraph, find the matching string and edit it in place. The site re-loads automatically while `npm run dev` is running.

After you're happy with the changes, run `npm run build` and follow the steps in [`DEPLOY.md`](DEPLOY.md) to publish them.

## Scripts

```bash
npm run dev        # Local dev server with hot reload
npm run build      # Build the production site into dist/
npm run preview    # Preview the built site locally
```

## Tech & versions

- Astro 4
- Tailwind CSS 3
- TypeScript 5
- PHP 7+ (for the contact form on the host; not needed locally)

## License

© The Amigos Project. All rights reserved.
