export interface Task {
  id: string;
  title: string;
  description: string;
  status: "Pending" | "InProgress" | "Completed";
  createdAt: string;
}

export type TaskStatus = Task["status"];

export interface CreateTaskRequest {
  title: string;
  description: string;
  status: TaskStatus;
}

export interface UpdateTaskRequest {
  id: string;
  status: TaskStatus;
}