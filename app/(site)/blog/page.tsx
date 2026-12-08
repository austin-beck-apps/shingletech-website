import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/app/components/Breadcrumbs";
import CtaBand from "@/app/components/CtaBand";
import { BUSINESS } from "@/app/lib/business";
import { formatPostDate, listPublishedPosts } from "@/app/lib/blog";

// Publishing refreshes this page right away; the hourly refresh is a backstop.
export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Roofing Tips & Advice for Missouri Homeowners",
  description: `Practical roofing advice from ${BUSINESS.name}: storm damage, roof replacement, repairs, siding and gutters for homeowners in Franklin County and the surrounding Missouri area.`,
  alternates: { canonical: "/blog" },
};

export default async function BlogIndexPage() {
  const posts = await listPublishedPosts();

  return (
    <>
      <Breadcrumbs
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Blog", href: "/blog" },
        ]}
      />

      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-red-950 text-white py-10 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-red-400 font-semibold mb-3">The ShingleTech Blog</p>
            <h1 className="text-3xl md:text-5xl font-bold mb-4">Roofing Tips &amp; Advice</h1>
            <p className="text-lg md:text-xl text-slate-300 leading-relaxed">
              Straight answers about roofs, storms, siding and gutters for Missouri homeowners — from
              the local crew that does the work.
            </p>
          </div>
        </div>
      </section>

      <section className="py-10 md:py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {posts.length === 0 ? (
            <p className="text-lg text-slate-600 text-center py-10">
              Our first articles are on the way. In the meantime, call us at{" "}
              <a href={BUSINESS.phoneHref} className="text-red-600 font-semibold">
                {BUSINESS.phone}
              </a>{" "}
              with any roofing question.
            </p>
          ) : (
            <ul className="grid gap-6 md:grid-cols-2">
              {posts.map((post) => (
                <li key={post.id}>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="group block h-full rounded-xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md hover:border-red-200 transition"
                  >
                    <time
                      dateTime={post.published_at ? new Date(post.published_at).toISOString() : undefined}
                      className="text-sm text-slate-500"
                    >
                      {formatPostDate(post.published_at)}
                    </time>
                    <h2 className="mt-2 text-xl font-bold text-slate-900 group-hover:text-red-600 transition-colors">
                      {post.title}
                    </h2>
                    <p className="mt-3 text-slate-600 leading-relaxed">{post.description}</p>
                    <span className="mt-4 inline-block font-semibold text-red-600">Read article →</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
