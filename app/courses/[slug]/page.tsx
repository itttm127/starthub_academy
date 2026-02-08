import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCourseBySlug, absoluteUrl } from "@/lib/courses/get-course";
import type { Course } from "@/lib/courses/types";

interface CoursePageProps {
  params: Promise<{ slug: string }>;
}

/** Pre-render known course slugs at build time (SSG) for performance. */
export async function generateStaticParams() {
  const { MOCK_COURSES } = await import("@/lib/courses/mock-data");
  return MOCK_COURSES.map((c) => ({ slug: c.slug }));
}

/**
 * Dynamic metadata for SEO: title, description, Open Graph.
 * Runs on the server; data fetch is memoized with the page fetch in Next.js 14.
 */
export async function generateMetadata({
  params,
}: CoursePageProps): Promise<Metadata> {
  const { slug } = await params;
  const course = await getCourseBySlug(slug);
  if (!course) {
    return { title: "Course Not Found" };
  }

  const title = course.name;
  const description = course.shortDescription || course.description;
  const ogImage = course.image ? absoluteUrl(course.image) : undefined;
  const canonical = absoluteUrl(`/courses/${course.slug}`);

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      type: "website",
      url: canonical,
      siteName: "StartHub Academy",
      locale: "en_US",
      ...(ogImage && { images: [{ url: ogImage, alt: course.name }] }),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(ogImage && { images: [ogImage] }),
    },
  };
}

/**
 * JSON-LD Course schema for rich snippets (Google).
 * https://schema.org/Course
 */
function CourseJsonLd({ course }: { course: Course }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: course.name,
    description: course.description,
    provider: {
      "@type": "Organization",
      name: course.provider.name,
      ...(course.provider.url && { url: course.provider.url }),
    },
    ...(course.duration && { timeRequired: course.duration }),
    ...(course.level && { educationalLevel: course.level }),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

/**
 * Course Detail page — Server Component (SSR).
 * Data is fetched on the server; HTML is sent with content for SEO and fast FCP.
 */
export default async function CoursePage({ params }: CoursePageProps) {
  const { slug } = await params;
  const course = await getCourseBySlug(slug);

  if (!course) {
    notFound();
  }

  return (
    <>
      <CourseJsonLd course={course} />
      <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
        <article itemScope itemType="https://schema.org/Course">
          <header className="mb-8 border-b border-gray-200 pb-6">
            <h1
              className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl"
              itemProp="name"
            >
              {course.name}
            </h1>
            {course.provider && (
              <p className="mt-2 text-lg text-gray-600" itemProp="provider">
                <span itemProp="name">{course.provider.name}</span>
              </p>
            )}
          </header>

          <section
            className="prose prose-gray max-w-none"
            itemProp="description"
            aria-label="Course description"
          >
            <p className="text-gray-700 leading-relaxed">{course.description}</p>
          </section>

          {(course.duration || course.level) && (
            <section
              className="mt-8 flex flex-wrap gap-4 text-sm text-gray-600"
              aria-label="Course details"
            >
              {course.duration && (
                <span>
                  <strong className="text-gray-900">Duration:</strong>{" "}
                  {course.duration}
                </span>
              )}
              {course.level && (
                <span>
                  <strong className="text-gray-900">Level:</strong>{" "}
                  {course.level}
                </span>
              )}
            </section>
          )}
        </article>

        <nav className="mt-12 border-t border-gray-200 pt-6" aria-label="Breadcrumb">
          <a
            href="/"
            className="text-blue-600 hover:underline focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded"
          >
            ← Back to courses
          </a>
        </nav>
      </main>
    </>
  );
}
