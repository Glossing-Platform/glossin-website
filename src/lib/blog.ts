// The GLOSSIN blog: Revive Learning's articles for parents and teachers, copied from the Parents & Teacher Corner
// by scripts/copy-articles.ts. Every word in an article is kept as written; this file only sorts, labels and checks.
import data from "../data/articles.json";

export type Audience = "parents" | "teachers" | "both";
export const TOPICS = {
  "early-reading": "Early reading",
  "reading-at-home": "Reading at home",
  motivation: "Reluctant readers",
  nonfiction: "Nonfiction",
  assessment: "Assessment",
  "struggling-readers": "Struggling readers & dyslexia",
  asl: "Sign language & ASL",
  technology: "Technology & AI",
  "culture-history": "Culture & history",
  "comics-graphic-novels": "Comics & graphic novels",
  "books-authors": "Books & authors",
  literacy: "What literacy means",
} as const;
export type Topic = keyof typeof TOPICS;

export type Inline = { text: string; bold?: boolean; italic?: boolean; href?: string };
export type Block =
  | { type: "heading"; level: 2 | 3; text: string }
  | { type: "paragraph"; inlines: Inline[] }
  | { type: "list"; ordered: boolean; items: Inline[][] };

export type Article = {
  slug: string;
  title: string;
  summary: string;
  audience: Audience;
  topics: Topic[];
  gradeMin: number | null;
  gradeMax: number | null;
  readingMinutes: number;
  body: Block[];
};

export const AUDIENCE_LABEL: Record<Audience, string> = {
  parents: "For parents",
  teachers: "For teachers",
  both: "For parents & teachers",
};

const gradeName = (grade: number) =>
  grade <= -2 ? "Babies & toddlers" : grade === -1 ? "Pre-K" : grade === 0 ? "K" : `Grade ${grade}`;

/** "All ages", "Babies & toddlers – K", "Grades 6–12". Same wording as the app's Corner. */
export function gradeRangeLabel(min: number | null, max: number | null): string {
  if (min === null && max === null) return "All ages";
  const lo = min ?? -2;
  const hi = max ?? 12;
  if (lo === hi) return gradeName(lo);
  if (lo >= 1) return `Grades ${lo}–${hi}`;
  return `${gradeName(lo)} – ${gradeName(hi)}`;
}

/** Only web and mail links become links; anything else stays plain text. */
export const safeHref = (href: string | undefined): string | null =>
  href && /^(https?:\/\/|mailto:)/i.test(href) ? href : null;

/** Parents first, then parents & teachers, then teachers; by title within each. */
export function sortArticles(list: readonly Article[]): Article[] {
  const order: Record<Audience, number> = { parents: 0, both: 1, teachers: 2 };
  return [...list].sort((a, b) => order[a.audience] - order[b.audience] || a.title.localeCompare(b.title));
}

export const ARTICLES: Article[] = sortArticles(data as Article[]);

/** Topics that have at least one article, in TOPICS order. */
export const usedTopics = (list: readonly Article[]): Topic[] =>
  (Object.keys(TOPICS) as Topic[]).filter((t) => list.some((a) => a.topics.includes(t)));

export const articlesFor = (topic: Topic, list: readonly Article[] = ARTICLES) =>
  list.filter((a) => a.topics.includes(topic));

/** Other articles that share a topic with this one, most shared topics first. */
export function relatedTo(article: Article, list: readonly Article[] = ARTICLES, limit = 3): Article[] {
  return list
    .filter((a) => a.slug !== article.slug)
    .map((a) => ({ a, shared: a.topics.filter((t) => article.topics.includes(t)).length }))
    .filter((x) => x.shared > 0)
    .sort((x, y) => y.shared - x.shared)
    .slice(0, limit)
    .map((x) => x.a);
}
