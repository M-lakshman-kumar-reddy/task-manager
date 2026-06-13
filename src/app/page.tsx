"use client";

import TaskForm from "@/components/TaskForm";
import TaskList from "@/components/TaskList";
import { useTaskStore } from "@/store/taskStore";

export default function Home() {
  const tasks = useTaskStore((s) => s.tasks);
  const darkMode = useTaskStore((s) => s.darkMode);
  const toggleDarkMode = useTaskStore((s) => s.toggleDarkMode);

  const done = tasks.filter((t) => t.completed).length;
  const pending = tasks.filter((t) => !t.completed).length;

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? "bg-gray-900" : "bg-gradient-to-br from-slate-50 via-indigo-50/30 to-purple-50/20"}`}>
      <div className="max-w-2xl mx-auto px-4 py-10">

        {/* Header */}
        <div className="flex items-start justify-between mb-8">
          <div>
            <h1 className={`text-3xl font-bold tracking-tight ${darkMode ? "text-white" : "text-gray-900"}`}>
              Task Manager
            </h1>
            {tasks.length > 0 && (
              <p className={`text-sm mt-1 ${darkMode ? "text-gray-400" : "text-gray-500"}`}>
                {done} done · {pending} pending
              </p>
            )}
          </div>

          <button
            onClick={toggleDarkMode}
            className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all text-lg ${
              darkMode
                ? "bg-gray-800 hover:bg-gray-700 border border-gray-700"
                : "bg-white hover:bg-gray-50 border border-gray-200 shadow-sm"
            }`}
            aria-label="Toggle dark mode"
          >
            {darkMode ? "☀️" : "🌙"}
          </button>
        </div>

        {/* Progress Bar */}
        {tasks.length > 0 && (
          <div className={`mb-6 p-4 rounded-2xl border ${darkMode ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100"}`}>
            <div className="flex justify-between items-center mb-2">
              <span className={`text-xs font-medium ${darkMode ? "text-gray-400" : "text-gray-500"}`}>Progress</span>
              <span className={`text-xs font-bold ${darkMode ? "text-gray-300" : "text-gray-600"}`}>
                {tasks.length > 0 ? Math.round((done / tasks.length) * 100) : 0}%
              </span>
            </div>
            <div className={`w-full h-2 rounded-full overflow-hidden ${darkMode ? "bg-gray-700" : "bg-gray-100"}`}>
              <div
                className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full transition-all duration-500"
                style={{ width: `${tasks.length > 0 ? (done / tasks.length) * 100 : 0}%` }}
              />
            </div>
          </div>
        )}

        <TaskForm />
        <TaskList />
      </div>
    </div>
  );
}
