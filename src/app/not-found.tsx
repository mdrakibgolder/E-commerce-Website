import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container py-16">
      <div className="card mx-auto max-w-lg p-8 text-center">
        <h1 className="text-6xl font-black tracking-tight">404</h1>
        <p className="mt-3 text-2xl font-bold">Page not found.</p>
        <p className="mt-2 text-gray-700">The page you&apos;re looking for doesn&apos;t exist or has been moved.</p>
        <div className="mt-6 flex flex-col gap-3">
          <Link href="/" className="btn btn-primary">
            Back to home
          </Link>
          <Link href="/catalog" className="btn btn-muted">
            Browse catalog
          </Link>
        </div>
      </div>
    </div>
  );
}
