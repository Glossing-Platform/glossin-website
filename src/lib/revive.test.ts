import { describe, expect, it } from "vitest";
import { BOOKLETS, FAMILY_QUOTES, REVIVE_BRANDS, SIGHT_WORDS, checkerNote } from "./revive";

describe("Revive Learning facts", () => {
  it("lists GLOSSIN, Read2Think and Pennez as its brands", () => {
    expect(REVIVE_BRANDS.map((b) => b.name)).toEqual(["GLOSSIN", "Read2Think", "Pennez"]);
  });
  it("sells the Pre-K and Kindergarten booklets at $5.99", () => {
    expect(BOOKLETS.map((b) => [b.id, b.price, b.words])).toEqual([
      ["prek", "$5.99", 40],
      ["kindergarten", "$5.99", 52],
    ]);
  });
  it("has the Dolch lists the old checker used, without duplicates", () => {
    expect(SIGHT_WORDS.prek.words).toHaveLength(40);
    expect(SIGHT_WORDS.first.words).toHaveLength(40);
    expect(SIGHT_WORDS.second.words).toHaveLength(46);
    for (const g of Object.values(SIGHT_WORDS)) expect(new Set(g.words).size).toBe(g.words.length);
  });
  it("names no individuals in family quotes", () => {
    for (const q of FAMILY_QUOTES) expect(q.who).not.toMatch(/Lynn|Tanner|Josiah|Eniola/);
  });
});

describe("checkerNote", () => {
  it("uses the 90 / 70 / 50 cut points", () => {
    expect(checkerNote(100).level).toBe("strong");
    expect(checkerNote(90).level).toBe("strong");
    expect(checkerNote(89).level).toBe("good");
    expect(checkerNote(70).level).toBe("good");
    expect(checkerNote(69).level).toBe("gap");
    expect(checkerNote(50).level).toBe("gap");
    expect(checkerNote(49).level).toBe("support");
    expect(checkerNote(0).level).toBe("support");
  });
});
