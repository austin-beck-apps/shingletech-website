"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import MarkdownArticle from "@/app/components/MarkdownArticle";

interface EditablePost {
  id: number;
  slug: string;
  title: string;
  description: string;
  body_md: string;
  status: "draft" | "published";
}

type Action = "save" | "publish" | "unpublish" | "delete";

export default function BlogEditor({ post }: { post: EditablePost }) {
  const router = useRouter();
  const [saved, setSaved] = useState(post);
  const [title, setTitle] = useState(post.title);
  const [slug, setSlug] = useState(post.slug);
  const [description, setDescription] = useState(post.description);
  const [body, setBody] = useState(post.body_md);
  const [tab, setTab] = useState<"preview" | "edit">("preview");
  const [busy, setBusy] = useState<Action | null>(null);
  const [message, setMessage] = useState<{ kind: "ok" | "error"; text: string } | null>(null);

  const dirty =
    title !== saved.title || slug !== saved.slug || description !== saved.description || body !== saved.body_md;
  const published = saved.status === "published";

  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  async function run(action: Action) {
    if (action === "publish" && !confirm("Publish this article on the website now?")) return;
    if (action === "unpublish" && !confirm("Take this article off the website? It goes back to drafts.")) return;
    if (action === "delete" && !confirm("Delete this post permanently? This can't be undone.")) return;

    setBusy(action);
    setMessage(null);
    try {
      if (action === "delete") {
        const res = await fetch(`/api/admin/blog/${post.id}`, { method: "DELETE" });
        if (!res.ok) throw new Error((await res.json()).error || "Couldn't delete the post.");
        router.push("/admin/blog");
        router.refresh();
        return;
      }

      const res = await fetch(`/api/admin/blog/${post.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          slug,
          description,
          body_md: body,
          ...(action === "save" ? {} : { action }),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Couldn't save.");

      const next = data.post as EditablePost;
      setSaved(next);
      setTitle(next.title);
      setSlug(next.slug);
      setDescription(next.description);
      setBody(next.body_md);
      setMessage({
        kind: "ok",
        text:
          action === "publish"
            ? "Published! It's live on the website now."
            : action === "unpublish"
              ? "Taken off the website and moved back to drafts."
              : "Changes saved.",
      });
      router.refresh();
    } catch (err) {
      setMessage({ kind: "error", text: err instanceof Error ? err.message : "Something went wrong." });
    } finally {
      setBusy(null);
    }
  }

  const inputCls = "w-full rounded-lg border border-slate-300 px-3 py-2 text-base bg-white";

  return (
    <div className="mt-4 space-y-6">
      <div className="flex flex-wrap items-center gap-3">
        <span
          className={`rounded-full px-3 py-1 text-xs font-bold ${
            published ? "bg-green-100 text-green-800" : "bg-amber-100 text-amber-900"
          }`}
        >
          {published ? "Published" : "Draft — not on the website"}
        </span>
        {published && (
          <a href={`/blog/${saved.slug}`} target="_blank" className="text-sm font-semibold text-red-600">
            View on site ↗
          </a>
        )}
        {dirty && <span className="text-sm text-slate-500">Unsaved changes</span>}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="md:col-span-2">
          <label htmlFor="post-title" className="block text-sm font-semibold mb-1">Title</label>
          <input id="post-title" value={title} maxLength={150} onChange={(e) => setTitle(e.target.value)} className={inputCls} />
        </div>
        <div className="md:col-span-2">
          <label htmlFor="post-description" className="block text-sm font-semibold mb-1">
            Summary <span className="font-normal text-slate-500">(shown in Google results — {description.length}/160 ideal)</span>
          </label>
          <textarea
            id="post-description"
            value={description}
            maxLength={320}
            rows={2}
            onChange={(e) => setDescription(e.target.value)}
            className={inputCls}
          />
        </div>
        <div className="md:col-span-2">
          <label htmlFor="post-slug" className="block text-sm font-semibold mb-1">Web address</label>
          <div className="flex items-center rounded-lg border border-slate-300 bg-white overflow-hidden">
            <span className="px-3 text-sm text-slate-500 whitespace-nowrap">shingletech.com/blog/</span>
            <input
              id="post-slug"
              value={slug}
              maxLength={80}
              onChange={(e) => setSlug(e.target.value)}
              className="w-full min-w-0 py-2 pr-3 text-base outline-none"
            />
          </div>
          {published && slug !== saved.slug && (
            <p className="text-xs text-amber-700 mt-1">Changing the address of a live article breaks any links already shared to it.</p>
          )}
        </div>
      </div>

      <div>
        <div className="flex gap-1 border-b border-slate-200" role="tablist">
          {(["preview", "edit"] as const).map((t) => (
            <button
              key={t}
              type="button"
              role="tab"
              aria-selected={tab === t}
              onClick={() => setTab(t)}
              className={`px-4 py-2 text-sm font-semibold border-b-2 -mb-px ${
                tab === t ? "border-red-600 text-slate-900" : "border-transparent text-slate-500 hover:text-slate-900"
              }`}
            >
              {t === "preview" ? "Preview" : "Edit text"}
            </button>
          ))}
        </div>
        {tab === "preview" ? (
          <div className="rounded-b-xl border border-t-0 border-slate-200 bg-white p-5 md:p-8">
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">{title}</h1>
            <MarkdownArticle markdown={body} />
          </div>
        ) : (
          <div>
            <textarea
              aria-label="Article text"
              value={body}
              onChange={(e) => setBody(e.target.value)}
              rows={28}
              className="w-full rounded-b-xl border border-t-0 border-slate-300 p-4 font-mono text-sm leading-relaxed bg-white"
            />
            <p className="text-xs text-slate-500 mt-1">
              ## makes a heading, **bold**, - starts a bullet, [link text](/contact) makes a link.
            </p>
          </div>
        )}
      </div>

      {message && (
        <p
          role="status"
          className={`rounded-lg px-4 py-3 text-sm font-semibold ${
            message.kind === "ok" ? "bg-green-50 text-green-800" : "bg-red-50 text-red-700"
          }`}
        >
          {message.text}
        </p>
      )}

      <div className="sticky bottom-0 -mx-4 sm:mx-0 border-t border-slate-200 bg-slate-50/95 backdrop-blur px-4 py-3 sm:rounded-xl sm:border flex flex-wrap items-center gap-2">
        {!published && (
          <button
            type="button"
            onClick={() => run("publish")}
            disabled={busy !== null}
            className="rounded-lg bg-green-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-green-700 disabled:opacity-60"
          >
            {busy === "publish" ? "Publishing…" : "Approve & publish"}
          </button>
        )}
        <button
          type="button"
          onClick={() => run("save")}
          disabled={busy !== null || !dirty}
          className="rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-700 disabled:opacity-40"
        >
          {busy === "save" ? "Saving…" : published ? "Save & update live article" : "Save draft"}
        </button>
        {published && (
          <button
            type="button"
            onClick={() => run("unpublish")}
            disabled={busy !== null}
            className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:border-slate-500 disabled:opacity-60"
          >
            {busy === "unpublish" ? "Unpublishing…" : "Unpublish"}
          </button>
        )}
        <button
          type="button"
          onClick={() => run("delete")}
          disabled={busy !== null}
          className="ml-auto px-3 py-2.5 text-sm font-semibold text-slate-500 hover:text-red-600 disabled:opacity-60"
        >
          {busy === "delete" ? "Deleting…" : "Delete"}
        </button>
      </div>
    </div>
  );
}
