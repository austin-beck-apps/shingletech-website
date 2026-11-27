"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function DeleteBlockButton({ id }: { id: number }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  return (
    <button
      type="button"
      disabled={busy}
      onClick={async () => {
        if (!confirm("Remove this availability block?")) return;
        setBusy(true);
        try {
          const res = await fetch(`/api/admin/availability/${id}`, { method: "DELETE" });
          if (!res.ok) {
            alert((await res.json()).error || "Could not remove block");
            return;
          }
          router.refresh();
        } finally {
          setBusy(false);
        }
      }}
      className="text-sm font-semibold text-slate-500 hover:text-red-600 disabled:opacity-50 flex-shrink-0"
    >
      {busy ? "Removing…" : "Remove"}
    </button>
  );
}
