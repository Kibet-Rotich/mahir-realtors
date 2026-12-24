import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <h1 className="text-8xl font-bold text-primary-600 font-display mb-4">404</h1>
        <h2 className="font-display text-2xl font-semibold text-primary-800 mb-3">Page Not Found</h2>
        <p className="text-warm-600 mb-8">
          Sorry, the page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/" className="btn-primary">
            Go Home
          </Link>
          <Link href="/properties" className="btn-secondary">
            Browse Properties
          </Link>
        </div>
      </div>
    </div>
  );
}
