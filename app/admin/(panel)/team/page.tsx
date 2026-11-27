import type { Metadata } from "next";
import { getSql } from "@/app/lib/db";
import { requirePageUser } from "@/app/lib/auth";
import TeamManager from "../../_components/TeamManager";
import ChangePasswordForm from "../../_components/ChangePasswordForm";

export const metadata: Metadata = { title: "Team & Account" };

export default async function TeamPage() {
  const me = await requirePageUser();
  const sql = getSql();
  const users =
    me.role === "owner"
      ? await sql<{ id: number; name: string; email: string; role: "owner" | "staff" }[]>`
          SELECT id, name, email, role FROM admin_users ORDER BY role, name`
      : [];

  return (
    <div className="grid lg:grid-cols-5 gap-8">
      <div className="lg:col-span-3">
        <h1 className="text-2xl font-bold mb-1">Team</h1>
        {me.role === "owner" ? (
          <>
            <p className="text-slate-500 text-sm mb-5">
              Everyone listed can sign in to manage appointments and availability. Only owners can
              manage the team.
            </p>
            <TeamManager users={users} currentUserId={me.id} />
          </>
        ) : (
          <p className="text-slate-500 text-sm">
            You&apos;re signed in as <strong>{me.name}</strong> ({me.email}). Ask an owner to add or
            remove team members.
          </p>
        )}
      </div>
      <div className="lg:col-span-2">
        <h2 className="text-lg font-bold mb-4">Change my password</h2>
        <ChangePasswordForm />
      </div>
    </div>
  );
}
