"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

interface TeamUser {
  id: number;
  name: string;
  email: string;
  role: "owner" | "staff";
}

const inputClass =
  "w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent";

async function send(url: string, method: string, body?: unknown): Promise<string | null> {
  const res = await fetch(url, {
    method,
    headers: body ? { "Content-Type": "application/json" } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });
  return res.ok ? null : (await res.json()).error || "Something went wrong";
}

export default function TeamManager({ users, currentUserId }: { users: TeamUser[]; currentUserId: number }) {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", role: "staff", password: "" });
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<{ kind: "ok" | "error"; text: string } | null>(null);

  const addUser = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setMessage(null);
    const error = await send("/api/admin/users", "POST", form);
    setBusy(false);
    if (error) {
      setMessage({ kind: "error", text: error });
      return;
    }
    setMessage({ kind: "ok", text: `Added ${form.name}. Share the temporary password with them privately.` });
    setForm({ name: "", email: "", role: "staff", password: "" });
    router.refresh();
  };

  const resetPassword = async (user: TeamUser) => {
    const password = prompt(`New temporary password for ${user.name} (min 10 characters):`);
    if (!password) return;
    const error = await send(`/api/admin/users/${user.id}`, "PATCH", { password });
    alert(error ?? `Password reset. ${user.name} has been signed out and must use the new password.`);
  };

  const removeUser = async (user: TeamUser) => {
    if (!confirm(`Remove ${user.name}? They'll lose access immediately.`)) return;
    const error = await send(`/api/admin/users/${user.id}`, "DELETE");
    if (error) alert(error);
    else router.refresh();
  };

  return (
    <div className="space-y-6">
      <ul className="bg-white rounded-xl border border-slate-200 divide-y divide-slate-100">
        {users.map((u) => (
          <li key={u.id} className="px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <div className="font-semibold">
                {u.name}
                {u.id === currentUserId && <span className="text-slate-400 font-normal"> (you)</span>}
              </div>
              <div className="text-sm text-slate-500">
                {u.email} · <span className="capitalize">{u.role}</span>
              </div>
            </div>
            {u.id !== currentUserId && (
              <div className="flex gap-4 text-sm font-semibold">
                <button type="button" onClick={() => resetPassword(u)} className="text-slate-500 hover:text-slate-900">
                  Reset password
                </button>
                <button type="button" onClick={() => removeUser(u)} className="text-slate-500 hover:text-red-600">
                  Remove
                </button>
              </div>
            )}
          </li>
        ))}
      </ul>

      <form onSubmit={addUser} className="bg-white rounded-xl border border-slate-200 p-5 space-y-3">
        <h2 className="font-bold">Add a team member</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          <input aria-label="Name" placeholder="Name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={inputClass} />
          <input aria-label="Email" type="email" placeholder="Email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={inputClass} />
          <select aria-label="Role" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} className={inputClass}>
            <option value="staff">Staff — appointments &amp; availability</option>
            <option value="owner">Owner — also manages team</option>
          </select>
          <input
            aria-label="Temporary password"
            type="text"
            placeholder="Temporary password (10+ chars)"
            required
            minLength={10}
            autoComplete="off"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            className={inputClass}
          />
        </div>
        {message && (
          <p className={`text-sm px-3 py-2 rounded-lg border ${message.kind === "ok" ? "bg-green-50 border-green-200 text-green-800" : "bg-red-50 border-red-200 text-red-800"}`}>
            {message.text}
          </p>
        )}
        <button type="submit" disabled={busy} className="bg-slate-900 hover:bg-slate-800 disabled:opacity-50 text-white font-semibold px-4 py-2 rounded-lg">
          {busy ? "Adding…" : "Add team member"}
        </button>
      </form>
    </div>
  );
}
