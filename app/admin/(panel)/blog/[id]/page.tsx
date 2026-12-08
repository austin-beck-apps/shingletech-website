import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getSql } from "@/app/lib/db";
import type { BlogPost } from "@/app/lib/blog";
import BlogEditor from "../../../_components/BlogEditor";

export const metadata: Metadata = { title: "Edit blog post" };

export default async function EditBlogPostPage({ params }: { params: Promise<{ id: string }> }) {
  const id = Number((await params).id);
  if (!Number.isInteger(id)) notFound();

  const sql = getSql();
  const [post] = await sql<BlogPost[]>`SELECT * FROM blog_posts WHERE id = ${id}`;
  if (!post) notFound();

  return (
    <div>
      <Link href="/admin/blog" className="text-sm font-semibold text-slate-500 hover:text-red-600">
        ← All posts
      </Link>
      <BlogEditor
        post={{
          id: post.id,
          slug: post.slug,
          title: post.title,
          description: post.description,
          body_md: post.body_md,
          status: post.status,
        }}
      />
    </div>
  );
}
