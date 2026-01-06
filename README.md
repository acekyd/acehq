# AceHQ

A minimalist, content-focused site for showcasing projects and publishing short updates.

## Stack

- Nuxt 4 (Vue 3)
- TailwindCSS
- `@nuxt/content` (blog + markdown content)

## Local development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Content

### Projects
Projects are defined in:

- `data/projects.json`

Each project links directly to an external URL (no internal project detail pages).

### Blog
Blog posts are markdown files in:

- `content/blog/*.md`

Routes:

- `/blog` (index)
- `/blog/[slug]` (post)

## Notes

- Dark mode follows system preference.
- Primary layout is the single homepage with anchored sections.
