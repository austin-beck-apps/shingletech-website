import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FaPhone } from "react-icons/fa";
import Breadcrumbs from "@/app/components/Breadcrumbs";
import MarkdownArticle from "@/app/components/MarkdownArticle";
import { BUSINESS } from "@/app/lib/business";
import { formatPostDate, getPublishedPost, listPublishedPosts, readingMinutes } from "@/app/lib/blog";

export const revalidate = 3600;

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return (await listPublishedPosts(50)).map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const post = await getPublishedPost((await params).slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      url: `${BUSINESS.url}/blog/${post.slug}`,
      publishedTime: post.published_at ? new Date(post.published_at).toISOString() : undefined,
      modifiedTime: new Date(post.updated_at).toISOString(),
    },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const post = await getPublishedPost((await params).slug);
  if (!post) notFound();

  const url = `${BUSINESS.url}/blog/${post.slug}`;
  const published = post.published_at ? new Date(post.published_at).toISOString() : undefined;
  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    mainEntityOfPage: url,
    url,
    datePublished: published,
    dateModified: new Date(post.updated_at).toISOString(),
    author: { "@type": "Organization", name: BUSINESS.name, url: BUSINESS.url },
    publisher: { "@id": `${BUSINESS.url}/#business` },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Breadcrumbs
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Blog", href: "/blog" },
          { label: post.title, href: `/blog/${post.slug}` },
        ]}
      />

      <article className="py-10 md:py-14">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <header className="mb-8 md:mb-10">
            <h1 className="text-3xl md:text-5xl font-bold text-slate-900 leading-tight mb-4">{post.title}</h1>
            <p className="text-sm text-slate-500">
              <time dateTime={published}>{formatPostDate(post.published_at)}</time>
              <span aria-hidden> · </span>
              {readingMinutes(post.body_md)} min read
              <span aria-hidden> · </span>
              {BUSINESS.name}
            </p>
          </header>

          <MarkdownArticle markdown={post.body_md} />

          <aside className="mt-12 rounded-2xl bg-slate-900 text-white p-6 md:p-8">
            <h2 className="text-2xl font-bold mb-2">Have a question about your roof?</h2>
            <p className="text-slate-300 mb-6">
              Our local team will take a look and give you a free, no-pressure estimate.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/book?source=blog"
                className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-bold text-center transition-colors"
              >
                Book a Free Estimate
              </Link>
              <a
                href={BUSINESS.phoneHref}
                className="flex items-center justify-center gap-2 border-2 border-white/30 hover:border-white px-6 py-3 rounded-lg font-bold transition-colors"
              >
                <FaPhone aria-hidden /> {BUSINESS.phone}
              </a>
            </div>
          </aside>

          <p className="mt-10">
            <Link href="/blog" className="font-semibold text-red-600 hover:text-red-700">
              ← More roofing tips
            </Link>
          </p>
        </div>
      </article>
    </>
  );
}
