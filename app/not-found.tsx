import Link from "next/link";

export default function NotFound() {
  return (
    <section className="max-w-measure space-y-4 py-8">
      <h1 className="text-title text-ink">404 — Page not found</h1>
      <p className="text-body text-muted">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <div className="pt-2">
        <Link href="/" className="btn-secondary">
          Back to home
        </Link>
      </div>
    </section>
  );
}
