# Personal site

A minimal personal site for design work, projects, and writing — built with React, Vite, and TypeScript.

## Development

```sh
cd site
npm install
npm run dev
```

## Editing content

All site content lives in [`src/data/content.ts`](src/data/content.ts):

- `profile` — name, title, tagline, bio, email, and social links
- `designWorks` — design portfolio entries (title, description, year, tags, link)
- `projects` — links to projects you've built, with descriptions and tags
- `writings` — posts/essays, with title, date, excerpt, and a link

Entries marked `PLACEHOLDER` are stand-ins — replace them with your own work.

## Build

```sh
npm run build
```

Output goes to `dist/`.
