import { describe, it, expect } from "vitest";
import { validateHabitName } from "@/lib/validators";

describe("validateHabitName", () => {
  it("returns an error when habit name is empty", () => {
    expect(validateHabitName("").valid).toBe(false);
  });

  it("returns an error when habit name exceeds 60 characters", () => {
    const long = "a".repeat(61);
    expect(validateHabitName(long).valid).toBe(false);
  });

  it("returns a trimmed value when habit name is valid", () => {
    const result = validateHabitName("  Drink Water  ");
    expect(result.value).toBe("Drink Water");
  });
});