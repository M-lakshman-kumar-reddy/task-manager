import { create } from "zustand";
import { persist } from "zustand/middleware";
import { v4 as uuidv4 } from "uuid";
import { Task, Priority, FilterType } from "@/types/task";

interface TaskStore {
  tasks: Task[];
  activeFilter: FilterType;
  darkMode: boolean;
  addTask: (title: string, priority: Priority) => void;
  toggleDone: (id: string) => void;
  deleteTask: (id: string) => void;
  setFilter: (filter: FilterType) => void;
  toggleDarkMode: () => void;
  getFilteredTasks: () => Task[];
  getSortedByPriority: (tasks: Task[]) => Task[];
}

const PRIORITY_ORDER: Record<Priority, number> = {
  High: 0,
  Medium: 1,
  Low: 2,
};

export const useTaskStore = create<TaskStore>()(
  persist(
    (set, get) => ({
      tasks: [],
      activeFilter: "all",
      darkMode: false,

      addTask: (title: string, priority: Priority) => {
        const newTask: Task = {
          id: uuidv4(),
          title: title.trim(),
          priority,
          completed: false,
          createdAt: Date.now(),
        };
        set((state) => ({ tasks: [...state.tasks, newTask] }));
      },

      toggleDone: (id: string) => {
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === id ? { ...task, completed: !task.completed } : task
          ),
        }));
      },

      deleteTask: (id: string) => {
        set((state) => ({
          tasks: state.tasks.filter((task) => task.id !== id),
        }));
      },

      setFilter: (filter: FilterType) => {
        set({ activeFilter: filter });
      },

      toggleDarkMode: () => {
        set((state) => ({ darkMode: !state.darkMode }));
      },

      getFilteredTasks: () => {
        const { tasks, activeFilter } = get();
        const filtered =
          activeFilter === "all"
            ? tasks
            : activeFilter === "pending"
            ? tasks.filter((t) => !t.completed)
            : tasks.filter((t) => t.completed);
        return get().getSortedByPriority(filtered);
      },

      getSortedByPriority: (tasks: Task[]) => {
        return [...tasks].sort(
          (a, b) => PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority]
        );
      },
    }),
    {
      name: "task-manager-storage",
    }
  )
);
