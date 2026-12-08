import type { Metadata } from "next";
import Link from "next/link";
import { getSql } from "@/app/lib/db";
import { formatPostDate, type BlogPost } from "@/app/lib/blog";
import { isBlogGeneratorConfigured } from "@/app/lib/blog-generator";
import GenerateDraftButton from "../../_components/GenerateDraftButton";

export const metadata: Metadata = { title: "Blog" };

type Row = Pick<BlogPost, "id" | "slug" | "title" | "description" | "status" | "published_at" | "created_at">;

export default async function AdminBlogPage() {
  const sql = getSql();
  const posts = await sql<Row[]>`
    SELECT id, slug, title, description, status, published_at, created_at FROM blog_posts
    ORDER BY (status = 'draft') DESC, COALESCE(published_at, created_at) DESC`;
  const drafts = posts.filter((p) => p.status === "draft");
  const published = posts.filter((p) => p.status === "published");

  return (
    <div className="space-y-10">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold mb-1">Blog</h1>
          <p className="text-slate-500 text-sm max-w-2xl">
            A new draft is written every Monday morning and you&apos;ll get an email when it&apos;s ready.
            Nothing goes on the website until someone here reviews it and clicks Publish.
          </p>
        </div>
        <GenerateDraftButton configured={isBlogGeneratorConfigured()} />
      </div>

      <section>
        <h2 className="text-lg font-bold mb-3">
          Waiting for review <span className="text-slate-400 font-normal">({drafts.length})</span>
        </h2>
        {drafts.length === 0 ? (
          <p className="text-slate-500 text-sm">No drafts waiting. The next one arrives Monday.</p>
        ) : (
          <ul className="space-y-3">
            {drafts.map((post) => (
              <li key={post.id}>
                <Link
                  href={`/admin/blog/${post.id}`}
                  className="block rounded-xl border-2 border-amber-200 bg-amber-50 p-4 hover:border-amber-400 transition-colors"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <p className="font-bold text-slate-900">{post.title}</p>
                      <p className="text-sm text-slate-600 mt-1 line-clamp-2">{post.description}</p>
                    </div>
                    <span className="flex-shrink-0 rounded-full bg-amber-200 px-3 py-1 text-xs font-bold text-amber-900">
                      Review
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-2">Written {formatPostDate(post.created_at)}</p>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section>
        <h2 className="text-lg font-bold mb-3">
          Published <span className="text-slate-400 font-normal">({published.length})</span>
        </h2>
        {published.length === 0 ? (
          <p className="text-slate-500 text-sm">Nothing published yet.</p>
        ) : (
          <ul className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
            {published.map((post) => (
              <li key={post.id} className="flex items-center justify-between gap-4 p-4">
                <div className="min-w-0">
                  <Link href={`/admin/blog/${post.id}`} className="font-semibold text-slate-900 hover:text-red-600">
                    {post.title}
                  </Link>
                  <p className="text-xs text-slate-500 mt-1">Published {formatPostDate(post.published_at)}</p>
                </div>
                <Link
                  href={`/blog/${post.slug}`}
                  target="_blank"
                  className="flex-shrink-0 text-sm font-semibold text-slate-500 hover:text-red-600"
                >
                  View ↗
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
