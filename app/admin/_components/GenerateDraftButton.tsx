"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function GenerateDraftButton({ configured }: { configured: boolean }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [topic, setTopic] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  if (!configured) {
    return (
      <p className="text-xs text-slate-500 max-w-xs">
        Automatic drafts start once ANTHROPIC_API_KEY is added in Vercel.
      </p>
    );
  }

  async function write() {
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/admin/blog", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(topic.trim() ? { topic: topic.trim() } : {}),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Couldn't write a draft.");
        return;
      }
      router.push(`/admin/blog/${data.id}`);
    } catch {
      setError("Couldn't reach the server. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="self-start md:self-auto rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-700"
      >
        Write a draft now
      </button>
    );
  }

  return (
    <div className="w-full md:w-96 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <label htmlFor="draft-topic" className="block text-sm font-semibold mb-1">
        Topic <span className="font-normal text-slate-500">(optional)</span>
      </label>
      <input
        id="draft-topic"
        value={topic}
        onChange={(e) => setTopic(e.target.value)}
        maxLength={200}
        disabled={busy}
        placeholder="e.g. What to do after a hail storm"
        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-base"
      />
      <p className="text-xs text-slate-500 mt-1">Leave blank to let it pick a timely topic.</p>
      {error && <p className="text-sm text-red-600 mt-2">{error}</p>}
      <div className="flex gap-2 mt-3">
        <button
          type="button"
          onClick={write}
          disabled={busy}
          className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-60"
        >
          {busy ? "Writing… (about 1–2 minutes)" : "Write draft"}
        </button>
        {!busy && (
          <button type="button" onClick={() => setOpen(false)} className="px-3 py-2 text-sm text-slate-500">
            Cancel
          </button>
        )}
      </div>
    </div>
  );
}
