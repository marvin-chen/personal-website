import Link from "next/link";
import { formatDate, getBlogPosts } from "app/lib/posts";

export const metadata = {
  title: "Writing",
  description: "Articles and notes by Marvin Chen.",
};

export default function BlogPosts() {
  const allBlogs = getBlogPosts();

  return (
    <div className="space-y-10">
      <header className="max-w-measure space-y-2">
        <h1 className="text-title text-ink">Writing</h1>
        <p className="text-body text-muted">Notes and posts.</p>
      </header>

      {allBlogs.length === 0 ? (
        <p className="border-t border-line pt-6 text-small text-muted">
          No posts published yet.
        </p>
      ) : (
        <ul className="divide-y divide-line border-t border-b border-line">
          {allBlogs
            .sort((a, b) =>
              new Date(a.metadata.publishedAt) >
              new Date(b.metadata.publishedAt)
                ? -1
                : 1
            )
            .map((post) => (
              <li key={post.slug}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between"
                >
                  <span className="min-w-0 break-words text-body font-medium text-ink transition-colors duration-150 group-hover:text-accent">
                    {post.metadata.title}
                  </span>
                  <time className="shrink-0 font-mono text-meta text-muted tabular-nums">
                    {formatDate(post.metadata.publishedAt, false)}
                  </time>
                </Link>
              </li>
            ))}
        </ul>
      )}
    </div>
  );
}
