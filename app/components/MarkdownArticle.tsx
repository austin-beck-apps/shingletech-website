import Link from "next/link";
import Markdown, { type Components } from "react-markdown";

/**
 * Renders a blog post's Markdown with the site's typography. Raw HTML in the
 * source is dropped (skipHtml), so a post can't inject markup or scripts.
 */
const components: Components = {
  h1: ({ children }) => <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mt-10 mb-4">{children}</h2>,
  h2: ({ children }) => <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mt-10 mb-4">{children}</h2>,
  h3: ({ children }) => <h3 className="text-xl font-bold text-slate-900 mt-8 mb-3">{children}</h3>,
  h4: ({ children }) => <h4 className="text-lg font-bold text-slate-900 mt-6 mb-2">{children}</h4>,
  p: ({ children }) => <p className="text-lg text-slate-700 leading-relaxed mb-5">{children}</p>,
  ul: ({ children }) => <ul className="list-disc pl-6 mb-5 space-y-2 text-lg text-slate-700">{children}</ul>,
  ol: ({ children }) => <ol className="list-decimal pl-6 mb-5 space-y-2 text-lg text-slate-700">{children}</ol>,
  li: ({ children }) => <li className="leading-relaxed pl-1">{children}</li>,
  strong: ({ children }) => <strong className="font-semibold text-slate-900">{children}</strong>,
  blockquote: ({ children }) => (
    <blockquote className="border-l-4 border-red-600 bg-red-50/50 pl-5 pr-4 py-3 my-6 rounded-r-lg">{children}</blockquote>
  ),
  hr: () => <hr className="my-10 border-slate-200" />,
  a: ({ href = "", children }) => {
    const cls = "text-red-600 font-semibold underline underline-offset-2 hover:text-red-700";
    if (href.startsWith("/") && !href.startsWith("//")) {
      return <Link href={href} className={cls}>{children}</Link>;
    }
    if (href.startsWith("tel:") || href.startsWith("mailto:")) {
      return <a href={href} className={cls}>{children}</a>;
    }
    return (
      <a href={href} className={cls} target="_blank" rel="noopener noreferrer nofollow">
        {children}
      </a>
    );
  },
  img: () => null,
};

export default function MarkdownArticle({ markdown }: { markdown: string }) {
  return (
    <Markdown components={components} skipHtml>
      {markdown}
    </Markdown>
  );
}
