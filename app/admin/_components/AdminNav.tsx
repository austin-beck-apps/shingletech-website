"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/admin", label: "Appointments" },
  { href: "/admin/availability", label: "Availability" },
  { href: "/admin/blog", label: "Blog" },
  { href: "/admin/team", label: "Team & Account" },
];

export default function AdminNav({ pendingDrafts = 0 }: { pendingDrafts?: number }) {
  const pathname = usePathname();
  return (
    <nav className="bg-slate-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex gap-1 overflow-x-auto">
        {LINKS.map((link) => {
          const active = link.href === "/admin" ? pathname === "/admin" : pathname.startsWith(link.href);
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`whitespace-nowrap px-4 py-3 text-sm font-semibold border-b-2 transition-colors ${
                active ? "border-red-500 text-white" : "border-transparent text-slate-400 hover:text-white"
              }`}
            >
              {link.label}
              {link.href === "/admin/blog" && pendingDrafts > 0 && (
                <span className="ml-1.5 rounded-full bg-amber-400 px-1.5 py-0.5 text-xs font-bold text-slate-900">
                  {pendingDrafts}
                </span>
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
