import "server-only";
import Anthropic from "@anthropic-ai/sdk";
import { betaZodOutputFormat } from "@anthropic-ai/sdk/helpers/beta/zod";
import { z } from "zod";
import { BUSINESS, SERVICES, SERVICE_AREAS, TRUST } from "./business";
import { getSql } from "./db";
import { slugify, uniqueSlug, type BlogPost } from "./blog";

/**
 * Writes one blog draft with Claude and saves it unpublished. A person
 * reviews, edits, and publishes it from /admin/blog — nothing here goes live
 * on its own.
 */

export function isBlogGeneratorConfigured(): boolean {
  return Boolean(process.env.ANTHROPIC_API_KEY && process.env.DATABASE_URL);
}

const MODEL = "claude-opus-5-5";

const DraftSchema = z.object({
  title: z.string().describe("Headline, ideally 45-65 characters, no site name."),
  description: z.string().describe("Meta description, 140-160 characters, plain sentence(s)."),
  topic: z.string().describe("A 2-5 word label for the topic, used to avoid repeats."),
  body_markdown: z.string().describe("The article body in Markdown, without the title."),
});

const SERVICE_PATHS = SERVICES.map((s) => `- ${s.title}: /services/${s.slug}`).join("\n");
const TOWNS = SERVICE_AREAS.filter((a) => a.county === "Franklin")
  .map((a) => a.city)
  .join(", ");

// Everything the writer may state about the company. Kept deliberately short:
// anything not listed here must not be claimed in a post.
const SYSTEM_PROMPT = `You write the weekly blog for ${BUSINESS.name}, a locally owned roofing and siding contractor in Franklin County, Missouri. Readers are homeowners (and some business owners) in ${TOWNS}, and nearby towns in west St. Louis, Jefferson, St. Charles, Warren, Gasconade and Crawford counties. The goal is genuinely useful, accurate articles that answer the questions people search for, written well enough that a local homeowner would trust the company more after reading.

Verified facts about ${BUSINESS.name} you may use (and nothing beyond these):
- Locally owned, serving the area since ${BUSINESS.founded}; owner ${BUSINESS.owner}.
- Phone ${BUSINESS.phone}. Free estimates and free inspections.
- Credentials: ${TRUST.credentials.join("; ")}.
- ${TRUST.googleRating}-star Google rating from ${TRUST.googleReviewCount} reviews.
- Services: ${SERVICES.map((s) => s.title).join(", ")}. Installs Owens Corning shingle systems. Helps homeowners document storm damage and work with their insurance adjuster.
- 24/7 emergency service for storm damage and leaks.

Hard rules:
- Never invent facts about the company: no prices or price ranges, warranty lengths, response-time promises, crew sizes, project counts, customer stories, quotes, or testimonials. If a price question comes up, say costs depend on the roof and point to a free estimate.
- No made-up statistics or studies. General, well-established roofing knowledge is fine; cite no numbers you can't stand behind. Building-code or insurance specifics vary, so tell readers to check their policy or local code rather than stating rules as fact.
- No fear-mongering or pressure tactics. Be honest that some problems don't need a new roof.
- Mention local places only in ways that are obviously true (town names, Missouri weather: hail, spring storms, summer heat, freeze-thaw winters). Don't name specific neighborhoods, businesses, or events.
- Don't stuff keywords. Use the town names naturally, at most a few times.

Format:
- 900-1,300 words of Markdown. Start with a short intro paragraph (no heading), then ## and ### headings. Never use a single # heading; the title is shown separately.
- Short paragraphs, plain language, practical specifics (what to look for, what to do, what to ask a contractor). Include one checklist or step list where it helps.
- End with "## Frequently Asked Questions" containing 3 questions as ### headings with direct 2-4 sentence answers, then a brief closing paragraph inviting readers to call ${BUSINESS.phone} or book a free estimate at /book.
- Link to 1-3 relevant service pages with relative Markdown links where they fit naturally:
${SERVICE_PATHS}
- Write in a warm, plainspoken, professional voice. Use "we" for ${BUSINESS.name} sparingly; the article is about the reader's home.`;

const TOPIC_BANK = [
  "Seasonal maintenance checklists (spring, summer, fall, winter)",
  "Hail damage: how to spot it, what to do after a storm, filing an insurance claim",
  "Wind damage and missing shingles",
  "Repair vs. replace: signs a roof is near the end of its life",
  "How long roofs last in Missouri (asphalt, metal, flat)",
  "Choosing shingle colors and styles",
  "Architectural vs. 3-tab shingles; what a roofing system includes (underlayment, ice & water barrier, ventilation, flashing)",
  "Attic ventilation, ice dams, and condensation",
  "Metal roofing pros and cons for Missouri homes",
  "Siding: vinyl vs. fiber cement, signs siding needs replacement",
  "Gutters, fascia, and soffit problems",
  "How to choose a roofing contractor and avoid storm chasers",
  "What to expect on roof replacement day",
  "Understanding roofing warranties (in general terms)",
  "Commercial flat roofs: TPO, EPDM, coatings, maintenance",
  "Leaks: finding the source, emergency steps, chimney and skylight flashing",
  "Moss, algae streaks, and roof cleaning do's and don'ts",
  "Energy efficiency and roof color/ventilation in Missouri summers",
];

function seasonContext(now: Date): string {
  const month = now.toLocaleString("en-US", { month: "long", timeZone: "America/Chicago" });
  return `Today is ${now.toLocaleDateString("en-US", { dateStyle: "long", timeZone: "America/Chicago" })}. Pick something timely for ${month} in east-central Missouri when it fits.`;
}

export async function generateBlogDraft(options: { requestedTopic?: string } = {}): Promise<BlogPost> {
  if (!isBlogGeneratorConfigured()) throw new Error("ANTHROPIC_API_KEY or DATABASE_URL is not set");
  const sql = getSql();

  const recent = await sql<{ title: string; topic: string | null }[]>`
    SELECT title, topic FROM blog_posts ORDER BY created_at DESC LIMIT 40`;
  const recentList = recent.length
    ? recent.map((p) => `- ${p.title}${p.topic ? ` [${p.topic}]` : ""}`).join("\n")
    : "(none yet)";

  const topicInstruction = options.requestedTopic?.trim()
    ? `Write about this topic, requested by the office: ${options.requestedTopic.trim().slice(0, 300)}`
    : `Choose one topic. Ideas (not exhaustive):\n${TOPIC_BANK.map((t) => `- ${t}`).join("\n")}`;

  const client = new Anthropic();
  const response = await client.beta.messages.parse({
    model: MODEL,
    max_tokens: 16000,
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default",
    output_config: { effort: "medium", format: betaZodOutputFormat(DraftSchema) },
    system: SYSTEM_PROMPT,
    messages: [
      {
        role: "user",
        content: `${seasonContext(new Date())}

Already written (don't repeat these topics or angles):
${recentList}

${topicInstruction}

Write the article.`,
      },
    ],
  });

  if (response.stop_reason === "refusal") throw new Error("The model declined to write this draft.");
  if (response.stop_reason === "max_tokens") throw new Error("The draft was cut off; try again.");
  const draft = response.parsed_output;
  if (!draft) throw new Error("The model's response couldn't be read as a draft.");

  // Keep the body consistent with the page: no top-level heading inside the article.
  const body = draft.body_markdown.replace(/^#\s+.*\n+/, "").trim();
  const slug = await uniqueSlug(slugify(draft.title));

  const [post] = await sql<BlogPost[]>`
    INSERT INTO blog_posts (slug, title, description, body_md, topic, generated)
    VALUES (${slug}, ${draft.title.trim()}, ${draft.description.trim()}, ${body}, ${draft.topic.trim()}, true)
    RETURNING *`;
  return post;
}
