# Site images

This folder contains every image used on the website. Drop replacement files in
here using the same filename as the placeholder, and they will appear on the
live site after the next build.

| File                              | Used for                                  |
| --------------------------------- | ----------------------------------------- |
| `logo.svg`                        | Header logo + hero logo                   |
| `founding-story.svg`              | Photo next to the Founding Story copy     |
| `team/afra.svg`                   | Founder portrait                          |
| `team/adile.svg`                  | Founder portrait                          |
| `team/sofia.svg`                  | Project Coordinator portrait              |
| `team/daniela.svg`                | Project Coordinator portrait              |
| `team/nancy.svg`                  | Project Coordinator portrait              |
| `team/afia.svg`                   | Project Coordinator portrait              |
| `team/ellen.svg`                  | Project Coordinator portrait              |

## Replacing a placeholder with a real photo

1. Save the new photo into this folder. JPG or PNG is recommended for photos —
   for example `team/afra.jpg`.
2. Open `src/content/site.ts` and find the matching `photo:` line. Update the
   filename to match (for example change `/images/team/afra.svg` to
   `/images/team/afra.jpg`).
3. Re-build the site and re-upload the `dist/` folder (see `DEPLOY.md`).

## Recommended sizes

- **Logo**: SVG (vector) is ideal so it scales perfectly. A transparent PNG at
  ~600×600px also works.
- **Team headshots**: square crops (e.g. 600×600px), JPG. The site renders
  them in circles automatically.
- **Founding-story photo**: landscape, around 1200×900px, JPG.

## Regenerating placeholders

If you ever delete a placeholder by accident, run:

```bash
node scripts/generate-placeholders.mjs
```
