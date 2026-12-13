import { describe, expect, it } from "vitest";
import { shouldResetScrollOnNavigation } from "../core/providers/scroll-to-top";

describe("shouldResetScrollOnNavigation", () => {
  it("skips scroll reset on initial mount", () => {
    expect(shouldResetScrollOnNavigation(null, "/uk", "")).toBe(false);
    expect(shouldResetScrollOnNavigation(null, "/uk/recipes/borscht", "")).toBe(false);
  });

  it("skips scroll reset when only query string changes (same pathname)", () => {
    expect(shouldResetScrollOnNavigation("/uk/search", "/uk/search", "")).toBe(false);
  });

  it("skips scroll reset when a URL hash is present", () => {
    expect(shouldResetScrollOnNavigation("/uk", "/uk/about", "#team")).toBe(false);
  });

  it("triggers scroll reset when pathname changes without a hash", () => {
    expect(shouldResetScrollOnNavigation("/uk", "/uk/search", "")).toBe(true);
    expect(shouldResetScrollOnNavigation("/uk/search", "/uk/recipes/borscht", "")).toBe(true);
  });
});
