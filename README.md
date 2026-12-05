# Portfolio

<img width="1920" height="1080" alt="shot 1x" src="https://github.com/user-attachments/assets/06423a7d-8e58-4c1f-ae0d-f8268533d3ac" />

My personal portfolio, live at **[nishul.dev](https://www.nishul.dev/)**.

It covers my work experience, projects, blog posts, resume, a GitHub contribution graph, and a few extra pages (books, favourites, prompts).

## Tech stack

- [Next.js 16](https://nextjs.org/) (App Router) with React 19 and TypeScript
- [Tailwind CSS 4](https://tailwindcss.com/) and [shadcn/ui](https://ui.shadcn.com/) components on [Radix UI](https://www.radix-ui.com/)
- [Motion](https://motion.dev/) for animations and [Lenis](https://lenis.darkroom.engineering/) for smooth scrolling
- `next-themes` for light and dark mode, with view transitions
- Deployed on [Vercel](https://vercel.com/)

## Getting started

Requires Node.js 20 or newer.

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

Other scripts:

```bash
npm run build   # production build
npm run start   # serve the production build
npm run lint    # run ESLint
```

## Project structure

```
src/
  app/          Pages (App Router) and the GitHub contributions API route
  components/   UI components, grouped by section (landing, projects, blog, ...)
  config/       Site content: projects, experience, skills, blog posts, meta
  lib/          Helpers
public/         Images, icons and sounds
```

Most content changes only need an edit in `src/config/`.

## Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_URL` | No | Site URL used for metadata. Defaults to `https://www.nishul.dev`. |
