import { Habit } from "@/types/habit";

export function toggleHabitCompletion(habit: Habit, date: string): Habit {
  const completions = [...new Set(habit.completions)];

  const exists = completions.includes(date);

  const updated = exists
    ? completions.filter((d) => d !== date)
    : [...completions, date];

  return {
    ...habit,
    completions: updated,
  };
}
