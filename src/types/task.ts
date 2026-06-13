export type Priority = "Low" | "Medium" | "High";
export type FilterType = "all" | "pending" | "done";

export interface Task {
  id: string;
  title: string;
  priority: Priority;
  completed: boolean;
  createdAt: number;
}
