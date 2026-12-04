// Revive Learning, GLOSSIN's parent company (founder, 2026-12-04).
// Two sides of one hat: Revive Learning is the trusted community name behind the stories, booklets and
// teaching; GLOSSIN is the new technology, research and creative side. These pages carry over the
// content of revivelearning.org, which will redirect here.

export const REVIVE_URL = "https://revivelearning.org";

// Every story, book and lesson belongs to Revive Learning; these are its brands.
export const REVIVE_BRANDS = [
  {
    name: "GLOSSIN",
    status: "New",
    text: "Our new technology, research and creative studio: leveled stories with ASL editions for hearing and Deaf families.",
  },
  {
    name: "Read2Think",
    status: "Since 2014",
    text: "Our reading platform and workbooks. Read2Think is becoming GLOSSIN, and its stories move with it.",
  },
  {
    name: "Pennez",
    status: "Earlier work",
    text: "An earlier generation of our reading tools. What we learned from it shapes GLOSSIN.",
  },
] as const;

// Figures as published on revivelearning.org. Founder, 2026-12-04: "Keep them, we have data".
// Put the link to the evidence in `source` before the custom domain goes live.
export const REVIVE_RESULTS = {
  rating: "4.9",
  families: "2,400+",
  monthsAhead: "6",
  source: "",
} as const;

export type Booklet = {
  id: "prek" | "kindergarten";
  name: string;
  price: string;
  words: number;
  pages?: number;
  text: string;
  cover: string;
};

// Printed sight-word booklets; every section has a QR code that opens the matching online lesson.
export const BOOKLETS: Booklet[] = [
  {
    id: "prek",
    name: "Pre-K Sight Word Booklet",
    price: "$5.99",
    words: 40,
    pages: 85,
    text: "40 foundational sight words and 85 activity pages, for ages 3 to 5. The first step before Kindergarten.",
    cover: "/revive/prek-booklet-cover.svg",
  },
  {
    id: "kindergarten",
    name: "Kindergarten Sight Word Booklet",
    price: "$5.99",
    words: 52,
    text: "52 Kindergarten Dolch words that build on the Pre-K list.",
    cover: "/revive/kindergarten-booklet-cover.png",
  },
];

export const BOOKLET_SECTIONS = [
  ["Trace it", "Children trace each word to learn its shape."],
  ["Color it", "Coloring pages that keep the word in front of them."],
  ["Puzzles", "Find, match and build the word."],
  ["Reading fluency", "Short lines to read aloud, again and again."],
  ["QR code", "Every section links to the same words online, in a new format."],
] as const;

// What families said on revivelearning.org. Shown by role only: the GLOSSIN site names no individuals.
export const FAMILY_QUOTES = [
  {
    quote:
      "My child's understanding of reading has increased in just a few months. When we first started, she was struggling to sound out words. Now she reads whole words and full sentences.",
    who: "Mom of a kindergartener, St. Louis, MO",
  },
  {
    quote:
      "She's no longer intimidated by reading. She and I are enjoying the process together, one step closer to her goal of becoming an author.",
    who: "Mom of four, Houston, TX",
  },
  {
    quote: "The stories feature real-world topics and highlight people of color. My child is not only learning how to read. She loves to read.",
    who: "Second-grade educator and father",
  },
] as const;

// Dolch sight-word lists (public domain), as used by the revivelearning.org checker.
export const SIGHT_WORDS = {
  prek: {
    label: "Pre-K and Kindergarten",
    words: ["a", "and", "away", "big", "blue", "can", "come", "down", "find", "for", "funny", "go", "help", "here", "I", "in", "is", "it", "jump", "little", "look", "make", "me", "my", "not", "one", "play", "red", "run", "said", "see", "the", "three", "to", "two", "up", "we", "where", "yellow", "you"],
  },
  first: {
    label: "1st grade",
    words: ["after", "again", "an", "any", "as", "ask", "by", "could", "every", "fly", "from", "give", "going", "had", "has", "her", "him", "his", "how", "just", "know", "let", "live", "may", "of", "old", "once", "open", "over", "put", "round", "some", "stop", "take", "thank", "them", "think", "walk", "were", "when"],
  },
  second: {
    label: "2nd grade",
    words: ["always", "around", "because", "been", "before", "best", "both", "buy", "call", "cold", "does", "don't", "fast", "first", "five", "found", "gave", "goes", "green", "its", "made", "many", "off", "or", "pull", "read", "right", "sing", "sit", "sleep", "tell", "their", "these", "those", "upon", "us", "use", "very", "wash", "which", "why", "wish", "work", "would", "write", "your"],
  },
} as const;

export type Grade = keyof typeof SIGHT_WORDS;

/** The checker's note for a share of words known (0-100). Same cut points as revivelearning.org; calmer words. */
export function checkerNote(pct: number): { level: "strong" | "good" | "gap" | "support"; text: string } {
  if (pct >= 90) return { level: "strong", text: "Right on track for this list. Keep practicing with the booklet's fluency and puzzle pages." };
  if (pct >= 70) return { level: "good", text: "A good start. Practice the words below for ten minutes a day and check again in a few weeks." };
  if (pct >= 50) return { level: "gap", text: "There's a gap worth closing. A free reading evaluation shows the full picture and what to do next." };
  return { level: "support", text: "Your child would benefit from targeted support, and it can be done. Book a free reading evaluation for a plan." };
}
