"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="max-w-measure space-y-4 py-8">
      <h1 className="text-title text-ink">Something went wrong</h1>
      <p className="text-body text-muted">
        An unexpected error occurred while rendering this page.
      </p>
      <div className="pt-2">
        <button
          type="button"
          onClick={() => reset()}
          className="inline-flex items-center rounded-control bg-ink px-4 py-2 text-small font-medium text-canvas"
        >
          Try again
        </button>
      </div>
    </section>
  );
}
