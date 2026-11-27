import { describe, expect, it } from "vitest";
import { modules, filterModules, completionPercent } from "@/lib/teenearn-data";

describe("Release 1 catalog", () => {
  it("contains exactly the eight modules in the approved first release", () => {
    expect(modules.map((module) => module.id)).toEqual(["01", "02", "14", "15", "17", "18", "19", "20"]);
  });
  it("limits Finance Academy to Money & Currency and Saving & Budgeting", () => {
    expect(modules.find((module) => module.id === "02")?.topics.slice(0, 2)).toEqual(["Money & Currency", "Saving & Budgeting"]);
    expect(filterModules("investing", "all")).toHaveLength(0);
  });
  it("filters by platform audience and topic search", () => {
    expect(filterModules("Hindi", "platform").map((module) => module.id)).toEqual(["19"]);
  });
  it("shows only bookmarked modules in saved view", () => {
    expect(filterModules("", "saved", ["02"] ).map((module) => module.id)).toEqual(["02"]);
  });
  it("calculates concrete progress without dividing by zero", () => {
    expect(completionPercent(4, 6)).toBe(67);
    expect(completionPercent(2, 8)).toBe(25);
    expect(completionPercent(0, 0)).toBe(0);
  });
});