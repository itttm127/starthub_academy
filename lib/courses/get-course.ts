import { MOCK_COURSES } from "./mock-data";
import type { Course } from "./types";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://starthub.academy";

/**
 * Simulates an async fetch (e.g. API or DB).
 * Used by both generateMetadata and the page for consistent SSR data.
 */
export async function getCourseBySlug(slug: string): Promise<Course | null> {
  // Simulate network/DB latency
  await new Promise((r) => setTimeout(r, 10));
  const course = MOCK_COURSES.find((c) => c.slug === slug) ?? null;
  return course;
}

/**
 * Returns absolute URL for a path (for OG and JSON-LD).
 */
export function absoluteUrl(path: string): string {
  return path.startsWith("http") ? path : `${BASE_URL}${path.startsWith("/") ? "" : "/"}${path}`;
}
