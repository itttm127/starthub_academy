# StartHub Academy — Course Detail (SEO & Performance)

High-performance, SEO-optimized **Course Detail** page built with **Next.js 14 (App Router)**, Server-Side Rendering, dynamic metadata, and JSON-LD structured data for rich snippets.

## Requirements checklist

- **Dynamic metadata**: `<title>`, meta description, and Open Graph tags are generated from mock course data via `generateMetadata`.
- **Structured data**: JSON-LD Schema.org `Course` (name, description, provider) for Google rich snippets.
- **Performance & SEO**: App Router, Server Components, optional static generation, semantic HTML, minimal CSS (Tailwind) — aimed at Lighthouse 90+ for Performance and SEO.
- **Tech**: Next.js App Router, TypeScript, Tailwind CSS. Mock data only.

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Course detail URLs:

- [http://localhost:3000/courses/nextjs-seo-performance](http://localhost:3000/courses/nextjs-seo-performance)
- [http://localhost:3000/courses/react-fundamentals](http://localhost:3000/courses/react-fundamentals)

## Project structure

```
app/
  layout.tsx              # Root layout, default metadata
  page.tsx                # Home: list of courses (links to detail)
  globals.css             # Tailwind + minimal global styles
  courses/
    [slug]/
      page.tsx            # Course detail (SSR/SSG), generateMetadata, JSON-LD
      not-found.tsx       # 404 for unknown slug
lib/
  courses/
    types.ts              # Course type
    mock-data.ts          # Mock courses
    get-course.ts         # getCourseBySlug(slug), absoluteUrl()
```

## Rendering & SEO

- **Course detail page**: Server Component. Data is fetched on the server with `getCourseBySlug(slug)`.
- **Static generation**: `generateStaticParams` pre-renders known course slugs at build time. Unknown slugs are rendered on demand (SSR).
- **Metadata**: `generateMetadata` in `app/courses/[slug]/page.tsx` sets:
  - `title` (combined with layout template: `"Course Name | StartHub Academy"`)
  - `description`
  - `openGraph`: title, description, url, siteName, locale, optional image
  - `twitter`: card, title, description, optional image
  - `alternates.canonical`
- **JSON-LD**: In the same file, a `<script type="application/ld+json">` outputs a Schema.org `Course` object (name, description, provider, optional timeRequired, educationalLevel) for rich snippets.

## Core Web Vitals

- **Server rendering**: No client-side data fetch for initial course content; HTML is sent with content.
- **Minimal JS**: Page is a Server Component; no heavy client bundles for the detail view.
- **Semantic HTML**: `<main>`, `<article>`, `<header>`, `<section>`, `<nav>`, proper headings and `aria-label` where useful.
- **Layout**: Tailwind only; system font stack; `main { min-height }` to reduce layout shift.
- **Lighthouse**: Run a production build and Lighthouse on the course URL:
  ```bash
  npm run build && npm run start
  ```
  Then audit [http://localhost:3000/courses/nextjs-seo-performance](http://localhost:3000/courses/nextjs-seo-performance) in DevTools (Lighthouse, Performance + SEO). Target: 90+ on both.

## Replacing mock data

- Swap `getCourseBySlug` in `lib/courses/get-course.ts` for your API or DB call.
- Keep the same `Course` shape from `lib/courses/types.ts` (or extend it and update the page/JSON-LD).
- Update `generateStaticParams` if you have a list of slugs (e.g. from CMS/API) so known courses stay statically generated.

## Contact

Submit the GitHub repo link to: **mikhail@starthub.academy**
