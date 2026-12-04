import { describe, expect, it } from "vitest";
import { GOOGLE_FORMS, PLANS, PRODUCTION_STEPS, ROLES } from "./site";

describe("site facts", () => {
  it("has Eniola's three plans at her prices", () => {
    expect(PLANS.map((p) => [p.name, p.price])).toEqual([
      ["Free", "$0"],
      ["Review", "$10"],
      ["Review + Live", "$20"],
    ]);
  });
  it("has the five creative roles, each with positive bonus points", () => {
    expect(ROLES.map((r) => r.id)).toEqual(["storyteller", "illustrator", "designer", "game", "animator"]);
    for (const r of ROLES) for (const c of r.certifications) expect(c.points).toBeGreaterThan(0);
  });
  it("has nine production steps", () => {
    expect(PRODUCTION_STEPS).toHaveLength(9);
  });
  it("only links forms to Google Forms", () => {
    for (const link of Object.values(GOOGLE_FORMS)) {
      if (link) expect(link).toMatch(/^https:\/\/(forms\.gle|docs\.google\.com\/forms)\//);
    }
  });
});
