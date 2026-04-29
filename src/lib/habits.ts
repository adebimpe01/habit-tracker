import { Habit } from "@/types/habit";

const KEY = "habit-tracker-habits";

/* ---------------- STORAGE HELPERS ---------------- */

export function getHabits(): Habit[] {
  if (typeof window === "undefined") return [];
  return JSON.parse(localStorage.getItem(KEY) || "[]");
}

export function saveHabits(habits: Habit[]) {
  localStorage.setItem(KEY, JSON.stringify(habits));
}

/* ---------------- CRUD ---------------- */

export function addHabit(habit: Habit) {
  const habits = getHabits();
  habits.push(habit);
  saveHabits(habits);
}

export function updateHabit(updated: Habit) {
  const habits = getHabits().map((h) =>
    h.id === updated.id ? updated : h
  );

  saveHabits(habits);
}

export function deleteHabit(id: string) {
  const habits = getHabits().filter((h) => h.id !== id);
  saveHabits(habits);
}

export function getUserHabits(userId: string) {
  return getHabits().filter((h) => h.userId === userId);
}