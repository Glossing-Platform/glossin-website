import { describe, expect, it } from "vitest";
import { ARTICLES, TOPICS, articlesFor, gradeRangeLabel, relatedTo, safeHref, usedTopics } from "./blog";

describe("blog articles", () => {
  it("publishes the 12 cleared articles and none of the held ones", () => {
    expect(ARTICLES).toHaveLength(12);
    const slugs = ARTICLES.map((a) => a.slug);
    for (const held of ["ai-and-biases", "best-online-reading-programs", "assessing-reading-and-effective-teaching"]) {
      expect(slugs).not.toContain(held);
    }
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("names no individual author (the site speaks as GLOSSIN and Revive Learning)", () => {
    const text = JSON.stringify(ARTICLES);
    expect(text).not.toMatch(/eniola|dove/i);
  });

  it("uses only known topics and body blocks", () => {
    for (const a of ARTICLES) {
      expect(a.topics.length).toBeGreaterThan(0);
      for (const t of a.topics) expect(Object.hasOwn(TOPICS, t)).toBe(true);
      for (const b of a.body) expect(["heading", "paragraph", "list"]).toContain(b.type);
    }
  });

  it("puts parents' articles first", () => {
    expect(ARTICLES[0].audience).toBe("parents");
    expect(ARTICLES.at(-1)?.audience).toBe("teachers");
  });

  it("lists every used topic with at least one article", () => {
    for (const t of usedTopics(ARTICLES)) expect(articlesFor(t).length).toBeGreaterThan(0);
  });

  it("suggests related articles that share a topic", () => {
    const a = ARTICLES.find((x) => x.slug === "reading-march-the-graphic-novel")!;
    const related = relatedTo(a);
    expect(related.length).toBeGreaterThan(0);
    for (const r of related) expect(r.topics.some((t) => a.topics.includes(t))).toBe(true);
  });
});

describe("helpers", () => {
  it("labels grade ranges the way the app does", () => {
    expect(gradeRangeLabel(null, null)).toBe("All ages");
    expect(gradeRangeLabel(-2, 0)).toBe("Babies & toddlers – K");
    expect(gradeRangeLabel(6, 12)).toBe("Grades 6–12");
  });
  it("only links web and mail addresses", () => {
    expect(safeHref("https://example.org")).toBe("https://example.org");
    expect(safeHref("javascript:alert(1)")).toBeNull();
    expect(safeHref(undefined)).toBeNull();
  });
});
