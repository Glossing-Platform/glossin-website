import { describe, expect, it } from "vitest";
import { FORM_ENDPOINTS, GOOGLE_FORMS, HERO_ART, PLANS, PRODUCTION_STEPS, ROLES, SAMPLE_PAGE, SIGNED_VIDEOS } from "./site";

describe("site facts", () => {
  it("has the three plans at their prices", () => {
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
  it("only sends on-site forms to a Google Apps Script web app", () => {
    for (const url of Object.values(FORM_ENDPOINTS)) {
      if (url) expect(url).toMatch(/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/);
    }
  });
  it("keeps the sample page's line the same as its signed video caption", () => {
    expect(SIGNED_VIDEOS.sample.caption).toBe(SAMPLE_PAGE.line);
  });
  it("draws the hero art from story pictures", () => {
    for (const slug of HERO_ART) expect(slug).toMatch(/^(k|g1p?)-[a-z-]+-p\d$/);
  });
});
