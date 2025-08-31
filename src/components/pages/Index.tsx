import { useState, useEffect } from "react";
import { TaskList } from "@/components/TaskList";
import { TaskForm } from "@/components/TaskForm";
import { Task, CreateTaskRequest, TaskStatus } from "../types/task";
import { api } from "../lib/api";
import { useToast } from "../hooks/use-toast";
import { CheckSquare } from "lucide-react";

const Index = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isCreating, setIsCreating] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    try {
      setIsLoading(true);
      const fetchedTasks = await api.getTasks();
      setTasks(fetchedTasks);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to load tasks. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateTask = async (taskData: CreateTaskRequest) => {
    try {
      setIsCreating(true);
      const newTask = await api.createTask(taskData);
      setTasks(prev => [newTask, ...prev]);
      toast({
        title: "Success",
        description: "Task created successfully!",
      });
    } catch (error) {
      toast({
        title: "Error", 
        description: "Failed to create task. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsCreating(false);
    }
  };

  const handleStatusChange = async (id: string, status: TaskStatus) => {
    try {
      const updatedTask = await api.updateTaskStatus({ id, status });
      setTasks(prev => prev.map(task => 
        task.id === id ? updatedTask : task
      ));
      toast({
        title: "Success",
        description: `Task status updated to ${status === "InProgress" ? "In Progress" : status}`,
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update task status. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleDeleteTask = async (id: string) => {
    try {
      await api.deleteTask(id);
      setTasks(prev => prev.filter(task => task.id !== id));
      toast({
        title: "Success",
        description: "Task deleted successfully!",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete task. Please try again.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border/50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-primary flex items-center justify-center">
              <CheckSquare className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                TaskFlow
              </h1>
              <p className="text-sm text-muted-foreground">
                Professional task management made simple
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto space-y-8">
          {/* Task Form */}
          <div className="max-w-2xl">
            <TaskForm onSubmit={handleCreateTask} isLoading={isCreating} />
          </div>

          {/* Task List */}
          <TaskList
            tasks={tasks}
            onStatusChange={handleStatusChange}
            onDelete={handleDeleteTask}
            isLoading={isLoading}
          />
        </div>
      </div>
    </div>
  );
};

export default Index;