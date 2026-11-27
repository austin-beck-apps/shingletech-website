import { NextResponse } from "next/server";
import { endSession } from "@/app/lib/auth";

export async function POST() {
  await endSession();
  return NextResponse.json({ ok: true });
}
