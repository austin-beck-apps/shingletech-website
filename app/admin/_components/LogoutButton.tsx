"use client";

import { useRouter } from "next/navigation";

export default function LogoutButton() {
  const router = useRouter();
  return (
    <button
      type="button"
      onClick={async () => {
        await fetch("/api/admin/logout", { method: "POST" });
        router.replace("/admin/login");
        router.refresh();
      }}
      className="bg-slate-700 hover:bg-slate-600 px-3 py-1.5 rounded-md font-semibold"
    >
      Sign out
    </button>
  );
}
