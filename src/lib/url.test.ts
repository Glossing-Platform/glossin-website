import { describe, expect, it } from "vitest";
import { stripBase, u } from "./url";

// Vitest runs with BASE_URL "/", the same as a custom-domain build.
describe("u and stripBase at the root", () => {
  it("leaves root paths and outside links alone", () => {
    expect(u("/plans")).toBe("/plans");
    expect(u("/")).toBe("/");
    expect(u("https://forms.gle/abc")).toBe("https://forms.gle/abc");
  });
  it("normalizes the current path", () => {
    expect(stripBase("/plans/")).toBe("/plans");
    expect(stripBase("/")).toBe("/");
  });
});
