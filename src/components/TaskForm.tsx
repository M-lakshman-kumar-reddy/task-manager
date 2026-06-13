"use client";

import { useState } from "react";
import { useTaskStore } from "@/store/taskStore";
import { Priority } from "@/types/task";

const PRIORITIES: Priority[] = ["Low", "Medium", "High"];

export default function TaskForm() {
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState<Priority>("Medium");
  const [error, setError] = useState("");
  const addTask = useTaskStore((s) => s.addTask);
  const darkMode = useTaskStore((s) => s.darkMode);

  const handleSubmit = () => {
    if (!title.trim()) {
      setError("Task title is required.");
      return;
    }
    addTask(title, priority);
    setTitle("");
    setPriority("Medium");
    setError("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") handleSubmit();
  };

  return (
    <div
      className={`rounded-2xl p-6 mb-6 shadow-sm border ${
        darkMode
          ? "bg-gray-800 border-gray-700"
          : "bg-white border-gray-100"
      }`}
    >
      <h2
        className={`text-sm font-semibold uppercase tracking-widest mb-4 ${
          darkMode ? "text-gray-400" : "text-gray-400"
        }`}
      >
        New Task
      </h2>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1">
          <input
            type="text"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              if (error) setError("");
            }}
            onKeyDown={handleKeyDown}
            placeholder="What needs to be done?"
            className={`w-full px-4 py-2.5 rounded-xl border text-sm outline-none transition-all focus:ring-2 ${
              error
                ? "border-red-400 focus:ring-red-200"
                : darkMode
                ? "bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:ring-indigo-500 focus:border-indigo-500"
                : "bg-gray-50 border-gray-200 text-gray-800 placeholder-gray-400 focus:ring-indigo-200 focus:border-indigo-400"
            }`}
          />
          {error && (
            <p className="text-xs text-red-500 mt-1.5 flex items-center gap-1">
              <span>⚠</span> {error}
            </p>
          )}
        </div>

        <div className="flex gap-2">
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value as Priority)}
            className={`px-3 py-2.5 rounded-xl border text-sm outline-none focus:ring-2 focus:ring-indigo-200 transition-all cursor-pointer ${
              darkMode
                ? "bg-gray-700 border-gray-600 text-white"
                : "bg-gray-50 border-gray-200 text-gray-700"
            }`}
          >
            {PRIORITIES.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>

          <button
            onClick={handleSubmit}
            className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white text-sm font-semibold rounded-xl transition-all shadow-sm hover:shadow-md"
          >
            Add
          </button>
        </div>
      </div>
    </div>
  );
}
