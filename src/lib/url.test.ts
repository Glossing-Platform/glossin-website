import { describe, expect, it } from "vitest";
import { stripBase, u } from "./url";

// Vitest runs with BASE_URL "/", the same as a custom-domain build.
describe("u", () => {
  it("adds a trailing slash to page links, keeping anchors", () => {
    expect(u("/plans")).toBe("/plans/");
    expect(u("/about#contact")).toBe("/about/#contact");
    expect(u("/")).toBe("/");
  });
  it("leaves files and outside links alone", () => {
    expect(u("/favicon.svg")).toBe("/favicon.svg");
    expect(u("https://forms.gle/abc")).toBe("https://forms.gle/abc");
  });
});

describe("stripBase", () => {
  it("normalizes the current path", () => {
    expect(stripBase("/plans/")).toBe("/plans");
    expect(stripBase("/")).toBe("/");
  });
});
