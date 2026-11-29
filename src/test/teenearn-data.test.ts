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
import { currentStreak, topicProgress, nextLesson, learningLevel } from "@/lib/teenearn-data";
describe("Real learner progress", () => {
  it("counts consecutive active days ending today or yesterday", () => {
    expect(currentStreak(["2026-11-27", "2026-11-28", "2026-11-29"], "2026-11-29")).toBe(3);
    expect(currentStreak(["2026-11-27", "2026-11-28"], "2026-11-29")).toBe(2);
    expect(currentStreak(["2026-11-25"], "2026-11-29")).toBe(0);
  });
  it("starts a new learner at zero with the first lesson next", () => {
    expect(topicProgress([]).every((t) => t.completed === 0)).toBe(true);
    expect(nextLesson([])?.id).toBe("money-1");
    expect(nextLesson(["money-1"])?.id).toBe("money-2");
  });
  it("levels up every 100 XP", () => {
    expect(learningLevel(0)).toBe(1);
    expect(learningLevel(240)).toBe(3);
  });
});
