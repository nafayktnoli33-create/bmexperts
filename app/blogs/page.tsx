import type { Metadata } from "next";
import Link from "next/link";
import { posts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Blogs",
  description:
    "Playbooks from live client work — the workflows we ship, the numbers we watch, and the mistakes we stopped repeating.",
};

function formatDate(d: string) {
  return new Date(d + "T00:00:00").toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function BlogsPage() {
  const featured = posts.find((p) => p.featured) ?? posts[0];
  const rest = posts.filter((p) => p.slug !== featured.slug);

  return (
    <>
      <section className="bg-hero-glow pb-20 pt-36 sm:pt-40">
        <div className="container-site">
          <span className="inline-flex rounded-full bg-white px-4 py-1.5 text-sm tracking-wide text-brand shadow-nav">
            Field Notes
          </span>
          <h1 className="h1 mt-7">
            Playbooks, <span className="text-brand">not platitudes.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-muted">
            Everything here comes out of live client work — the workflows we
            ship, the numbers we watch, and the mistakes we stopped repeating.
          </p>

          {/* Featured */}
          <Link
            href={`/blogs/${featured.slug}`}
            className="group mt-12 block rounded-4xl bg-brand-gradient p-8 text-white sm:p-11"
          >
            <span className="inline-flex items-center gap-3 rounded-full bg-white/15 px-4 py-1.5 text-xs text-white/90">
              Marketing <span>·</span> System <span>·</span> Support
            </span>
            <div className="mt-6 grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end">
              <div>
                <h2 className="text-3xl font-bold leading-tight tracking-[-0.02em] sm:text-5xl">
                  {featured.title}
                </h2>
                <p className="mt-4 max-w-lg text-white/85">{featured.excerpt}</p>
              </div>
              <div className="flex items-center justify-between gap-6 lg:justify-end">
                <span className="text-sm tracking-[0.2em] text-white/85">
                  {formatDate(featured.date)}
                </span>
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-brand transition-transform group-hover:translate-x-1">
                  <svg width="20" height="20" viewBox="0 0 18 18" fill="none" aria-hidden>
                    <path d="M3 9h11M10 4.5L14.5 9 10 13.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </div>
            </div>
          </Link>

          {/* Grid */}
          <div className="mt-14 grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((p) => (
              <Link key={p.slug} href={`/blogs/${p.slug}`} className="group">
                <span className="inline-flex rounded-full bg-brand-wash2 px-3 py-1 text-xs font-medium text-brand">
                  {p.category}
                </span>
                <h3 className="mt-4 text-xl font-bold leading-snug tracking-tight group-hover:text-brand">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {p.excerpt}
                </p>
                <div className="mt-4 flex items-center justify-between text-xs tracking-[0.15em] text-ink-muted">
                  <span>
                    {formatDate(p.date)} <span className="mx-1">·</span> {p.minutes} min
                  </span>
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden className="text-brand transition-transform group-hover:translate-x-0.5">
                    <path d="M3 9h11M10 4.5L14.5 9 10 13.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
