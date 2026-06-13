"use client";

import { useTaskStore } from "@/store/taskStore";
import TaskItem from "./TaskItem";
import FilterButtons from "./FilterButtons";

export default function TaskList() {
  const getFilteredTasks = useTaskStore((s) => s.getFilteredTasks);
  const activeFilter = useTaskStore((s) => s.activeFilter);
  const darkMode = useTaskStore((s) => s.darkMode);

  const filtered = getFilteredTasks();

  const emptyMessages: Record<string, { icon: string; text: string }> = {
    all: { icon: "📋", text: "No tasks yet. Add one above to get started." },
    pending: { icon: "✅", text: "No pending tasks — you're all caught up!" },
    done: { icon: "🎯", text: "No completed tasks yet. Start checking things off!" },
  };

  const empty = emptyMessages[activeFilter];

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <FilterButtons />
        {filtered.length > 0 && (
          <span className={`text-xs font-medium ${darkMode ? "text-gray-500" : "text-gray-400"}`}>
            {filtered.length} task{filtered.length !== 1 ? "s" : ""}
          </span>
        )}
      </div>

      {filtered.length === 0 ? (
        <div
          className={`flex flex-col items-center justify-center py-16 rounded-2xl border border-dashed ${
            darkMode ? "border-gray-700" : "border-gray-200"
          }`}
        >
          <span className="text-4xl mb-3">{empty.icon}</span>
          <p className={`text-sm ${darkMode ? "text-gray-500" : "text-gray-400"}`}>
            {empty.text}
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-2">
          {filtered.map((task) => (
            <TaskItem key={task.id} task={task} />
          ))}
        </div>
      )}
    </div>
  );
}
