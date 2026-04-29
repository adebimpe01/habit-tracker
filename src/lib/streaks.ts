export function calculateCurrentStreak(
  completions: string[],
  today?: string
): number {
  const unique = Array.from(new Set(completions));

  const sorted = unique.sort((a, b) => new Date(b).getTime() - new Date(a).getTime());

  const currentDate = today ? new Date(today) : new Date();
  const todayStr = currentDate.toISOString().split("T")[0];

  const hasToday = unique.includes(todayStr);

  if (!hasToday) return 0;

  let streak = 0;
  let cursor = new Date(todayStr);

  while (true) {
    const dateStr = cursor.toISOString().split("T")[0];

    if (unique.includes(dateStr)) {
      streak++;
      cursor.setDate(cursor.getDate() - 1);
    } else {
      break;
    }
  }

  return streak;
}