"use client";

import { Task, Priority } from "@/types/task";
import { useTaskStore } from "@/store/taskStore";

interface Props {
  task: Task;
}

const PRIORITY_STYLES: Record<Priority, string> = {
  Low: "bg-emerald-100 text-emerald-700",
  Medium: "bg-amber-100 text-amber-700",
  High: "bg-red-100 text-red-600",
};

const PRIORITY_DOT: Record<Priority, string> = {
  Low: "bg-emerald-500",
  Medium: "bg-amber-500",
  High: "bg-red-500",
};

const PRIORITY_STYLES_DARK: Record<Priority, string> = {
  Low: "bg-emerald-900/40 text-emerald-400",
  Medium: "bg-amber-900/40 text-amber-400",
  High: "bg-red-900/40 text-red-400",
};

export default function TaskItem({ task }: Props) {
  const toggleDone = useTaskStore((s) => s.toggleDone);
  const deleteTask = useTaskStore((s) => s.deleteTask);
  const darkMode = useTaskStore((s) => s.darkMode);

  return (
    <div
      className={`group flex items-center gap-3 p-4 rounded-xl border transition-all ${
        task.completed
          ? darkMode
            ? "opacity-50 bg-gray-800/50 border-gray-700"
            : "opacity-50 bg-gray-50 border-gray-100"
          : darkMode
          ? "bg-gray-800 border-gray-700 hover:border-indigo-500/50 hover:shadow-md hover:shadow-indigo-900/10"
          : "bg-white border-gray-100 hover:border-indigo-200 hover:shadow-md hover:shadow-indigo-50"
      }`}
    >
      {/* Checkbox */}
      <button
        onClick={() => toggleDone(task.id)}
        className={`flex-shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
          task.completed
            ? "bg-indigo-600 border-indigo-600"
            : darkMode
            ? "border-gray-500 hover:border-indigo-400"
            : "border-gray-300 hover:border-indigo-400"
        }`}
        aria-label={task.completed ? "Mark as pending" : "Mark as done"}
      >
        {task.completed && (
          <svg className="w-2.5 h-2.5 text-white" viewBox="0 0 10 8" fill="none">
            <path
              d="M1 4l2.5 2.5L9 1"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </button>

      {/* Title */}
      <span
        className={`flex-1 text-sm font-medium transition-all ${
          task.completed
            ? "line-through"
            : darkMode
            ? "text-gray-100"
            : "text-gray-700"
        } ${
          task.completed
            ? darkMode
              ? "text-gray-500"
              : "text-gray-400"
            : ""
        }`}
      >
        {task.title}
      </span>

      {/* Priority Badge */}
      <span
        className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${
          darkMode
            ? PRIORITY_STYLES_DARK[task.priority]
            : PRIORITY_STYLES[task.priority]
        }`}
      >
        <span className={`w-1.5 h-1.5 rounded-full ${PRIORITY_DOT[task.priority]}`} />
        {task.priority}
      </span>

      {/* Status Badge */}
      <span
        className={`hidden sm:block px-2.5 py-1 rounded-full text-xs font-medium ${
          task.completed
            ? darkMode
              ? "bg-gray-700 text-gray-400"
              : "bg-gray-100 text-gray-400"
            : darkMode
            ? "bg-indigo-900/40 text-indigo-400"
            : "bg-indigo-50 text-indigo-600"
        }`}
      >
        {task.completed ? "Done" : "Pending"}
      </span>

      {/* Delete Button */}
      <button
        onClick={() => deleteTask(task.id)}
        className={`opacity-0 group-hover:opacity-100 flex-shrink-0 w-7 h-7 rounded-lg flex items-center justify-center transition-all ${
          darkMode
            ? "text-gray-500 hover:text-red-400 hover:bg-red-900/30"
            : "text-gray-300 hover:text-red-500 hover:bg-red-50"
        }`}
        aria-label="Delete task"
      >
        <svg className="w-3.5 h-3.5" viewBox="0 0 14 14" fill="none">
          <path
            d="M1 1l12 12M13 1L1 13"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </button>
    </div>
  );
}
