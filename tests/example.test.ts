import { describe, it, expect } from "vitest";
function sum(a: number, b: number) {
  return a + b;
}

describe("sum", () => {
  it("adds two positive numbers", () => {
    expect(sum(2, 3)).toBe(5);
  });

  it("handles negative numbers", () => {
    expect(sum(-1, -4)).toBe(-5);
  });
});
