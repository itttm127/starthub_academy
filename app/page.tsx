import Link from "next/link";
import { MOCK_COURSES } from "@/lib/courses/mock-data";

export default function HomePage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <header className="mb-10">
        <h1 className="text-3xl font-bold text-gray-900">StartHub Academy</h1>
        <p className="mt-2 text-gray-600">
          High-performance, SEO-optimized course pages.
        </p>
      </header>

      <section aria-label="Course list">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Courses</h2>
        <ul className="space-y-4 list-none p-0 m-0">
          {MOCK_COURSES.map((course) => (
            <li key={course.id}>
              <Link
                href={`/courses/${course.slug}`}
                className="block rounded-lg border border-gray-200 bg-white p-4 shadow-sm transition hover:border-gray-300 hover:shadow"
              >
                <span className="font-medium text-gray-900">{course.name}</span>
                <span className="mt-1 block text-sm text-gray-600">
                  {course.shortDescription}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
