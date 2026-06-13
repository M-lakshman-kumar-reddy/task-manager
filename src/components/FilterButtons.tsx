"use client";

import { useTaskStore } from "@/store/taskStore";
import { FilterType } from "@/types/task";

const FILTERS: { value: FilterType; label: string }[] = [
  { value: "all", label: "All" },
  { value: "pending", label: "Pending" },
  { value: "done", label: "Done" },
];

export default function FilterButtons() {
  const activeFilter = useTaskStore((s) => s.activeFilter);
  const setFilter = useTaskStore((s) => s.setFilter);
  const tasks = useTaskStore((s) => s.tasks);
  const darkMode = useTaskStore((s) => s.darkMode);

  const counts: Record<FilterType, number> = {
    all: tasks.length,
    pending: tasks.filter((t) => !t.completed).length,
    done: tasks.filter((t) => t.completed).length,
  };

  return (
    <div
      className={`flex items-center gap-1 p-1 rounded-xl w-fit ${
        darkMode ? "bg-gray-800" : "bg-gray-100"
      }`}
    >
      {FILTERS.map(({ value, label }) => (
        <button
          key={value}
          onClick={() => setFilter(value)}
          className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${
            activeFilter === value
              ? "bg-indigo-600 text-white shadow-sm"
              : darkMode
              ? "text-gray-400 hover:text-gray-200"
              : "text-gray-500 hover:text-gray-700"
          }`}
        >
          {label}
          <span
            className={`text-xs font-bold px-1.5 py-0.5 rounded-md ${
              activeFilter === value
                ? "bg-white/20 text-white"
                : darkMode
                ? "bg-gray-700 text-gray-400"
                : "bg-white text-gray-500"
            }`}
          >
            {counts[value]}
          </span>
        </button>
      ))}
    </div>
  );
}
