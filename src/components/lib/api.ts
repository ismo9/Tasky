import { Task, CreateTaskRequest, UpdateTaskRequest } from "../types/task";

const API_BASE_URL = "http://localhost:5000/api";

export const api = {
  // Get all tasks
  async getTasks(): Promise<Task[]> {
    const res = await fetch(`${API_BASE_URL}/tasks`);
    if (!res.ok) throw new Error("Failed to fetch tasks");
    return res.json();
  },

  // Create a new task
  async createTask(taskData: CreateTaskRequest): Promise<Task> {
    const res = await fetch(`${API_BASE_URL}/tasks`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(taskData)
    });
    if (!res.ok) throw new Error("Failed to create task");
    return res.json();
  },

  // Update task status
  async updateTaskStatus(updateData: UpdateTaskRequest): Promise<Task> {
    const res = await fetch(`${API_BASE_URL}/tasks/${updateData.id}/status`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updateData)
    });
    if (!res.ok) throw new Error("Failed to update task status");
    return res.json();
  },

  // Delete a task
  async deleteTask(id: string): Promise<void> {
    const res = await fetch(`${API_BASE_URL}/tasks/${id}`, {
      method: "DELETE"
    });
    if (!res.ok) throw new Error("Failed to delete task");
  }
};