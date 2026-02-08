import Link from "next/link";

export default function CourseNotFound() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12 text-center">
      <h1 className="text-2xl font-bold text-gray-900">Course not found</h1>
      <p className="mt-2 text-gray-600">
        The course you're looking for doesn't exist or has been removed.
      </p>
      <Link
        href="/"
        className="mt-6 inline-block text-blue-600 hover:underline focus:outline-none focus:ring-2 focus:ring-blue-500 rounded"
      >
        Back to courses
      </Link>
    </main>
  );
}
