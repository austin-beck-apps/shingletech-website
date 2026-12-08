import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getSql } from "@/app/lib/db";
import { requireApiUser } from "@/app/lib/auth";
import { slugify, uniqueSlug, type BlogPost } from "@/app/lib/blog";

function refreshPublicPages(...slugs: string[]) {
  revalidatePath("/blog");
  for (const slug of new Set(slugs)) revalidatePath(`/blog/${slug}`);
  revalidatePath("/sitemap.xml");
}

function text(value: unknown, max: number): string | undefined {
  if (typeof value !== "string") return undefined;
  const trimmed = value.trim();
  return trimmed && trimmed.length <= max ? trimmed : undefined;
}

/** Save edits and/or publish/unpublish a post. */
export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireApiUser();
  if (auth.error) return auth.error;

  const id = Number((await params).id);
  if (!Number.isInteger(id)) return NextResponse.json({ error: "Invalid id" }, { status: 400 });

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const sql = getSql();
  const [current] = await sql<BlogPost[]>`SELECT * FROM blog_posts WHERE id = ${id}`;
  if (!current) return NextResponse.json({ error: "Post not found" }, { status: 404 });

  const title = "title" in body ? text(body.title, 150) : current.title;
  const description = "description" in body ? text(body.description, 320) : current.description;
  const bodyMd = "body_md" in body ? text(body.body_md, 100_000) : current.body_md;
  if (!title) return NextResponse.json({ error: "Title is required (150 characters max)." }, { status: 400 });
  if (!description) {
    return NextResponse.json({ error: "Summary is required (320 characters max)." }, { status: 400 });
  }
  if (!bodyMd) return NextResponse.json({ error: "The article can't be empty." }, { status: 400 });

  let slug = current.slug;
  if ("slug" in body && typeof body.slug === "string" && slugify(body.slug) !== current.slug) {
    slug = await uniqueSlug(slugify(body.slug), id);
  }

  const action = body.action;
  if (action !== undefined && action !== "publish" && action !== "unpublish") {
    return NextResponse.json({ error: "Unknown action" }, { status: 400 });
  }
  const status = action === "publish" ? "published" : action === "unpublish" ? "draft" : current.status;

  const [updated] = await sql<BlogPost[]>`
    UPDATE blog_posts SET
      title = ${title},
      description = ${description},
      body_md = ${bodyMd},
      slug = ${slug},
      status = ${status},
      published_at = CASE WHEN ${status} = 'published' THEN COALESCE(published_at, now()) ELSE published_at END,
      published_by = CASE WHEN ${action === "publish"} THEN ${auth.user.id} ELSE published_by END,
      updated_at = now()
    WHERE id = ${id}
    RETURNING *`;

  if (current.status === "published" || updated.status === "published") {
    refreshPublicPages(current.slug, updated.slug);
  }
  return NextResponse.json({ post: updated });
}

export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireApiUser();
  if (auth.error) return auth.error;

  const id = Number((await params).id);
  if (!Number.isInteger(id)) return NextResponse.json({ error: "Invalid id" }, { status: 400 });

  const sql = getSql();
  const [deleted] = await sql<{ slug: string; status: string }[]>`
    DELETE FROM blog_posts WHERE id = ${id} RETURNING slug, status`;
  if (!deleted) return NextResponse.json({ error: "Post not found" }, { status: 404 });
  if (deleted.status === "published") refreshPublicPages(deleted.slug);
  return NextResponse.json({ ok: true });
}
