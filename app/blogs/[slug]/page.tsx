import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPost, posts } from "@/lib/posts";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const post = getPost(params.slug);
  if (!post) return {};
  return { title: post.title, description: post.excerpt };
}

function formatDate(d: string) {
  return new Date(d + "T00:00:00").toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function PostPage({ params }: { params: { slug: string } }) {
  const post = getPost(params.slug);
  if (!post) notFound();

  const related = posts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <article className="bg-hero-glow pb-20 pt-36 sm:pt-40">
        <div className="container-site max-w-3xl">
          <Link href="/blogs" className="text-sm text-brand hover:underline">
            ← All posts
          </Link>
          <span className="ml-4 inline-flex rounded-full bg-brand-wash2 px-3 py-1 text-xs font-medium text-brand">
            {post.category}
          </span>
          <h1 className="mt-6 text-4xl font-bold leading-[1.08] tracking-[-0.02em] sm:text-5xl">
            {post.title}
          </h1>
          <p className="mt-4 text-sm tracking-[0.15em] text-ink-muted">
            {formatDate(post.date)} <span className="mx-1">·</span> {post.minutes} min read
          </p>
          <div className="mt-10 flex flex-col gap-6 text-[17px] leading-relaxed text-ink/90">
            {post.body.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          <div className="mt-14 rounded-3xl bg-brand-gradient p-8 text-white">
            <h2 className="text-2xl font-bold">Want this running in your business?</h2>
            <p className="mt-2 text-white/85">
              Get a free 20-minute audit — with the three fixes we&apos;d ship first.
            </p>
            <Link href="/contact" className="btn mt-5 bg-white text-brand hover:bg-brand-wash">
              Get a free audit
            </Link>
          </div>
        </div>
      </article>

      <section className="pb-20">
        <div className="container-site">
          <h2 className="text-2xl font-bold">Keep reading</h2>
          <div className="mt-6 grid gap-8 sm:grid-cols-3">
            {related.map((p) => (
              <Link key={p.slug} href={`/blogs/${p.slug}`} className="group">
                <span className="inline-flex rounded-full bg-brand-wash2 px-3 py-1 text-xs font-medium text-brand">
                  {p.category}
                </span>
                <h3 className="mt-3 font-semibold leading-snug group-hover:text-brand">
                  {p.title}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
