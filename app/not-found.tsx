import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Page not found | LMV', alternates: { canonical: null } };

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <p className="text-5xl font-semibold text-gray-100">404</p>
      <h1 className="mt-6 text-2xl font-semibold md:text-3xl">Page not found</h1>
      <Link href="/" className="btn-primary mt-8 min-h-11 px-6">
        Go to the home page
      </Link>
    </main>
  );
}
