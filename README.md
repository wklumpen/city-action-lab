# City Action Lab

Website for [City Action Lab](https://www.cityactionlab.org), built with [Astro](https://astro.build).

## Develop

```sh
npm install
npm run dev      # local server at http://localhost:4330
npm run check    # type check and production build
```

## Content

- Pages are in `src/pages/`.
- Team members are Markdown files in `src/content/team/`. The front matter holds
  the Team page card (summary, focus areas, photo, order); the body is the full
  profile. Set `draft: true` to hide someone.
- Headshots are in `src/assets/team/`, other photos in `src/assets/photos/`.

Old Squarespace URLs redirect to their new paths; see `astro.config.mjs`.
