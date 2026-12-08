import { NextResponse } from "next/server";
import { timingSafeEqual } from "node:crypto";
import { generateBlogDraft, isBlogGeneratorConfigured } from "@/app/lib/blog-generator";
import { countPendingDrafts } from "@/app/lib/blog";
import { sendOfficeNotification } from "@/app/lib/web3forms";
import { BUSINESS } from "@/app/lib/business";

// Writing a draft takes a minute or two.
export const maxDuration = 300;

/** Pause generation while this many drafts are already waiting, so unreviewed drafts can't pile up. */
const MAX_PENDING_DRAFTS = 3;

function authorized(request: Request): boolean {
  // Vercel Cron sends "Authorization: Bearer $CRON_SECRET" when CRON_SECRET is set.
  const secret = process.env.CRON_SECRET;
  if (!secret) return false;
  const expected = Buffer.from(`Bearer ${secret}`);
  const given = Buffer.from(request.headers.get("authorization") ?? "");
  return given.length === expected.length && timingSafeEqual(given, expected);
}

export async function GET(request: Request) {
  if (!authorized(request)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!isBlogGeneratorConfigured()) {
    return NextResponse.json({ skipped: "ANTHROPIC_API_KEY or DATABASE_URL not set" });
  }

  const pending = await countPendingDrafts();
  if (pending >= MAX_PENDING_DRAFTS) {
    return NextResponse.json({ skipped: `${pending} drafts already waiting for review` });
  }

  const post = await generateBlogDraft();

  try {
    await sendOfficeNotification(
      `New blog draft ready for review: ${post.title}`,
      [
        "This week's blog post draft is ready.",
        "",
        `Title: ${post.title}`,
        `Summary: ${post.description}`,
        "",
        `Review, edit, and publish it here: ${BUSINESS.url}/admin/blog/${post.id}`,
        "",
        "It stays unpublished until someone approves it.",
      ].join("\n")
    );
  } catch (err) {
    // The draft is saved either way; the admin panel also shows waiting drafts.
    console.error("Blog draft notification failed", err);
  }

  return NextResponse.json({ created: post.id, title: post.title });
}
