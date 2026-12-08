import { NextResponse } from "next/server";
import { requireApiUser } from "@/app/lib/auth";
import { generateBlogDraft, isBlogGeneratorConfigured } from "@/app/lib/blog-generator";
import { rateLimit } from "@/app/lib/rate-limit";

export const maxDuration = 300;

/** "Write a draft now" from the admin panel, optionally on a requested topic. */
export async function POST(request: Request) {
  const auth = await requireApiUser();
  if (auth.error) return auth.error;
  if (!isBlogGeneratorConfigured()) {
    return NextResponse.json({ error: "Draft writing isn't set up yet (ANTHROPIC_API_KEY is missing)." }, { status: 503 });
  }
  // Each draft is a paid API call; keep accidental double-clicks and loops cheap.
  if (!rateLimit(`blog-draft:${auth.user.id}`, 5, 60 * 60_000)) {
    return NextResponse.json({ error: "That's a lot of drafts — try again in an hour." }, { status: 429 });
  }

  let topic: string | undefined;
  try {
    const body = (await request.json()) as { topic?: unknown };
    if (typeof body.topic === "string") topic = body.topic;
  } catch {
    // No body: let the writer pick a topic.
  }

  try {
    const post = await generateBlogDraft({ requestedTopic: topic });
    return NextResponse.json({ id: post.id });
  } catch (err) {
    console.error("Blog draft generation failed", err);
    return NextResponse.json({ error: "Couldn't write a draft right now. Please try again." }, { status: 502 });
  }
}
