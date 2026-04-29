"use client";

import { useState } from "react";
import { addHabit } from "@/lib/habits";
import { Habit } from "../../types/habit";
import { getSession } from "@/lib/storage";

export default function CreateHabit({ onAdd }: any) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const handleCreate = () => {
    const session = getSession();
    if (!session) return;

    if (!name.trim()) return;

    const newHabit: Habit = {
      id: crypto.randomUUID(),
      userId: session.userId,
      name,
      description,
      frequency: "daily",
      createdAt: new Date().toISOString(),
      completions: [],
    };

    addHabit(newHabit);
    onAdd?.(newHabit);

    setName("");
    setDescription("");
  };

  return (
    <div data-testid="habit-form">
      <input
        data-testid="habit-name-input"
        placeholder="Habit name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        data-testid="habit-description-input"
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <button
        data-testid="habit-save-button"
        onClick={handleCreate}
      >
        Save Habit
      </button>
    </div>
  );
}