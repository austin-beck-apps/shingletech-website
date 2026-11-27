import type { Metadata } from "next";
import Image from "next/image";
import { redirect } from "next/navigation";
import { isBookingEnabled } from "@/app/lib/db";
import { getCurrentUser } from "@/app/lib/auth";
import LoginForm from "../_components/LoginForm";

export const metadata: Metadata = { title: "Sign In" };

export default async function LoginPage() {
  const enabled = isBookingEnabled();
  if (enabled && (await getCurrentUser())) redirect("/admin");

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-sm">
        <div className="flex flex-col items-center mb-8">
          <Image src="/logo.png" alt="ShingleTech logo" width={56} height={56} className="w-14 h-14 mb-3" />
          <h1 className="text-2xl font-bold">ShingleTech Admin</h1>
          <p className="text-slate-500 text-sm">Appointments &amp; scheduling</p>
        </div>
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-7">
          {enabled ? (
            <LoginForm />
          ) : (
            <p className="text-slate-600 text-center">
              The admin panel isn&apos;t configured yet. Set <code>DATABASE_URL</code> and{" "}
              <code>ADMIN_SESSION_SECRET</code> — see the README.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
