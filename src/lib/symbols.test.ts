import { describe, expect, it } from "vitest";
import { SYMBOLS, SYMBOL_FAMILIES } from "./symbols";

describe("GLOSSIN symbols", () => {
  it("every symbol has a word, a meaning and a known family", () => {
    const fams = new Set(SYMBOL_FAMILIES.map((f) => f.id));
    for (const s of Object.values(SYMBOLS)) {
      expect(s.word.length).toBeGreaterThan(0);
      expect(s.meaning.length).toBeGreaterThan(0);
      expect(fams.has(s.family)).toBe(true);
    }
  });
  it("uses no blue or navy", () => {
    for (const s of Object.values(SYMBOLS)) {
      for (const hex of s.body.match(/#[0-9A-Fa-f]{6}/g) ?? []) {
        const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
        expect(b > r && b > g, `${hex} is blue`).toBe(false);
      }
    }
  });
});
