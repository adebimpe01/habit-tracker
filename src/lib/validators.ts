export function validateHabitName(name: string) {
  if (!name || name.trim().length === 0) {
    return "Habit name is required";
  }

  if (name.length < 3) {
    return "Habit name too short";
  }

  return null;
}