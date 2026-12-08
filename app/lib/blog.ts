import "server-only";
import { getSql } from "./db";

export interface BlogPost {
  id: number;
  slug: string;
  title: string;
  description: string;
  body_md: string;
  topic: string | null;
  status: "draft" | "published";
  generated: boolean;
  published_at: Date | null;
  created_at: Date;
  updated_at: Date;
}

export type BlogPostSummary = Pick<BlogPost, "id" | "slug" | "title" | "description" | "published_at">;

/** The blog only needs the database (no admin secret) to show published posts. */
export function isBlogEnabled(): boolean {
  return Boolean(process.env.DATABASE_URL);
}

// The public pages and sitemap treat a database problem (including a
// not-yet-migrated blog_posts table) as "no posts" so the rest of the site
// keeps building and serving.

export async function listPublishedPosts(limit = 100): Promise<BlogPostSummary[]> {
  if (!isBlogEnabled()) return [];
  try {
    const sql = getSql();
    return await sql<BlogPostSummary[]>`
      SELECT id, slug, title, description, published_at FROM blog_posts
      WHERE status = 'published'
      ORDER BY published_at DESC
      LIMIT ${limit}`;
  } catch (err) {
    console.error("Couldn't load blog posts", err);
    return [];
  }
}

export async function getPublishedPost(slug: string): Promise<BlogPost | null> {
  if (!isBlogEnabled()) return null;
  try {
    const sql = getSql();
    const [post] = await sql<BlogPost[]>`
      SELECT * FROM blog_posts WHERE slug = ${slug} AND status = 'published'`;
    return post ?? null;
  } catch (err) {
    console.error("Couldn't load blog post", err);
    return null;
  }
}

export async function countPendingDrafts(): Promise<number> {
  const sql = getSql();
  const [{ count }] = await sql<{ count: number }[]>`
    SELECT count(*)::int AS count FROM blog_posts WHERE status = 'draft'`;
  return count;
}

export function slugify(title: string): string {
  return (
    title
      .toLowerCase()
      .normalize("NFKD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/&/g, " and ")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 80)
      .replace(/-+$/g, "") || "post"
  );
}

/** Appends -2, -3, … until the slug is free (ignoring the post being edited). */
export async function uniqueSlug(base: string, exceptId?: number): Promise<string> {
  const sql = getSql();
  const taken = new Set(
    (
      await sql<{ slug: string }[]>`
        SELECT slug FROM blog_posts
        WHERE (slug = ${base} OR slug LIKE ${base + "-%"}) AND id <> ${exceptId ?? -1}`
    ).map((r) => r.slug)
  );
  if (!taken.has(base)) return base;
  for (let n = 2; ; n++) {
    const candidate = `${base}-${n}`;
    if (!taken.has(candidate)) return candidate;
  }
}

export function formatPostDate(date: Date | string | null): string {
  if (!date) return "";
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "America/Chicago",
  });
}

/** Approximate reading time for the article header. */
export function readingMinutes(markdown: string): number {
  const words = markdown.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 230));
}
