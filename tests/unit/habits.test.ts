import { describe, it, expect } from "vitest";
import { toggleHabitCompletion } from "@/lib/toggleHabit";

const habit = {
  id: "1",
  userId: "u1",
  name: "Drink Water",
  description: "",
  frequency: "daily" as const,
  createdAt: "2026-01-01",
  completions: [],
};

describe("toggleHabitCompletion", () => {
  it("adds a completion date when the date is not present", () => {
    const updated = toggleHabitCompletion(habit, "2026-04-29");
    expect(updated.completions).toContain("2026-04-29");
  });

  it("removes a completion date when the date already exists", () => {
    const base = {
      ...habit,
      completions: ["2026-04-29"],
    };

    const updated = toggleHabitCompletion(base, "2026-04-29");
    expect(updated.completions).not.toContain("2026-04-29");
  });

  it("does not mutate the original habit object", () => {
    const base = { ...habit };
    toggleHabitCompletion(base, "2026-04-29");

    expect(base.completions.length).toBe(0);
  });

  it("does not return duplicate completion dates", () => {
    const updated = toggleHabitCompletion(habit, "2026-04-29");
    const duplicates = new Set(updated.completions);
    expect(duplicates.size).toBe(updated.completions.length);
  });
});