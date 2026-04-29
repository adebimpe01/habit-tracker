"use client";

import { Habit } from "@/types/habit";
import { toggleHabitCompletion } from "@/lib/toggleHabit";
import { updateHabit, deleteHabit } from "@/lib/habits";
import { calculateCurrentStreak } from "@/lib/streaks";

export default function HabitCard({
  habit,
  refresh,
}: {
  habit: Habit;
  refresh: () => void;
}) {
  const slug = habit.name
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "");

  const today = new Date().toISOString().split("T")[0];

  const toggle = () => {
    const updated = toggleHabitCompletion(habit, today);
    updateHabit(updated);
    refresh();
  };

  const handleDelete = () => {
    deleteHabit(habit.id);
    refresh();
  };

  const streak = calculateCurrentStreak(habit.completions, today);

  return (
    <div data-testid={`habit-card-${slug}`}>
      <h3>{habit.name}</h3>

      <p data-testid={`habit-streak-${slug}`}>
        🔥 Streak: {streak}
      </p>

      <button
        data-testid={`habit-complete-${slug}`}
        onClick={toggle}
      >
        Toggle Complete
      </button>

      <button
        data-testid={`habit-delete-${slug}`}
        onClick={handleDelete}
      >
        Delete
      </button>
    </div>
  );
}