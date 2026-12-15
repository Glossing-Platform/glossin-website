// Copies the parent and teacher articles from the Read2Think repository's Parents & Teacher Corner
// (curriculum/parent-corner/articles.json) into src/data/articles.json for the GLOSSIN blog.
//
// The user decided (2026-12-03) that websites copy articles at publish time instead of fetching them, so the site
// stays static. The user chose (2026-12-14) to publish only the 12 cleared articles: the same rule as
// revivelearning.org's blog (published, not an older version, not held back for revision).
//
// Usage: node scripts/copy-articles.ts <path to the Read2Think checkout>
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Held back until revised. Mirrors WEBSITE_HOLD in Read2Think's app/server/website-articles.ts; keep in step.
const HOLD = new Set([
  "assessing-reading-and-effective-teaching",
  "influences-of-comics-and-graphic-novels",
  "organizations-who-fought-for-black-liberation",
  "best-online-reading-programs",
  "what-is-ai-and-machine-learning",
  "ai-and-biases",
]);

const repo = process.argv[2];
if (!repo) throw new Error("Usage: node scripts/copy-articles.ts <path to the Read2Think checkout>");

type Source = {
  slug: string; title: string; summary: string; audience: string; topics: string[];
  gradeMin: number | null; gradeMax: number | null;
  readingMinutes: number; body: unknown[]; status: string; suggest: boolean;
};
const raw = JSON.parse(readFileSync(join(repo, "curriculum/parent-corner/articles.json"), "utf8"));
const all: Source[] = Array.isArray(raw) ? raw : raw.articles;

// Only what the blog shows. Author and source-file fields stay behind: the site credits Revive Learning.
const articles = all
  .filter((a) => a.status === "published" && a.suggest && !HOLD.has(a.slug))
  .map((a) => ({
    slug: a.slug,
    title: a.title,
    summary: a.summary,
    audience: a.audience,
    topics: a.topics,
    gradeMin: a.gradeMin,
    gradeMax: a.gradeMax,
    readingMinutes: a.readingMinutes,
    body: a.body,
  }));

writeFileSync(new URL("../src/data/articles.json", import.meta.url), `${JSON.stringify(articles, null, 2)}\n`);
console.log(`Copied ${articles.length} articles.`);
