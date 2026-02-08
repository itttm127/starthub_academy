import type { Course } from "./types";

/**
 * Mock course data for SSR and SEO demo.
 * In production, replace with API or DB fetch.
 */
export const MOCK_COURSES: Course[] = [
  {
    id: "1",
    slug: "nextjs-seo-performance",
    name: "Next.js: SEO & Performance Mastery",
    shortDescription:
      "Build high-performance, SEO-optimized web apps with Next.js App Router, SSR, and Core Web Vitals.",
    description:
      "Master Server-Side Rendering (SSR), dynamic metadata, structured data (JSON-LD), and Core Web Vitals optimization. Learn to deliver fast, crawlable pages that rank well and provide excellent user experience. Covers App Router, generateMetadata, image optimization, and semantic HTML.",
    provider: {
      name: "StartHub Academy",
      url: "https://starthub.academy",
    },
    duration: "PT4H30M",
    level: "Intermediate",
  },
  {
    id: "2",
    slug: "react-fundamentals",
    name: "React Fundamentals",
    shortDescription:
      "From components to hooks: build modern UIs with React.",
    description:
      "Learn React from the ground up. Components, JSX, state, props, hooks (useState, useEffect), and best practices. Build real projects and understand the React mental model.",
    provider: {
      name: "StartHub Academy",
      url: "https://starthub.academy",
    },
    duration: "PT6H",
    level: "Beginner",
  },
];
