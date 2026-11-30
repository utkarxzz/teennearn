import { describe, expect, it } from "vitest";
import { nextCandle } from "@/lib/release2";

describe("nextCandle", () => {
  it("opens at the previous close", () => { expect(nextCandle({ o: 40, h: 52, l: 39, c: 50 }, () => 0.5).o).toBe(50); });
  it("moves at most 3% per tick", () => {
    expect(nextCandle({ o: 100, h: 100, l: 100, c: 100 }, () => 0.999999).c).toBeLessThanOrEqual(103);
    expect(nextCandle({ o: 100, h: 100, l: 100, c: 100 }, () => 0).c).toBeGreaterThanOrEqual(97);
  });
  it("never drops below 1 coin", () => { expect(nextCandle({ o: 1, h: 1, l: 1, c: 1 }, () => 0).c).toBe(1); });
});
