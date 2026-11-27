import Image from "next/image";
import Link from "next/link";
import { requirePageUser } from "@/app/lib/auth";
import AdminNav from "../_components/AdminNav";
import LogoutButton from "../_components/LogoutButton";

export const dynamic = "force-dynamic";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const user = await requirePageUser();

  return (
    <>
      <header className="bg-slate-900 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-14">
          <Link href="/admin" className="flex items-center gap-2.5 font-bold">
            <Image src="/logo.png" alt="" width={28} height={28} className="w-7 h-7" />
            <span>ShingleTech Admin</span>
          </Link>
          <div className="flex items-center gap-4 text-sm">
            <span className="hidden sm:inline text-slate-300">{user.name}</span>
            <Link href="/" className="hidden sm:inline text-slate-400 hover:text-white">View site</Link>
            <LogoutButton />
          </div>
        </div>
        <AdminNav />
      </header>
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8">{children}</main>
    </>
  );
}
