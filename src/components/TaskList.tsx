import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { TaskCard } from "./TaskCard";
import { Task, TaskStatus } from "./types/task";
import { Search, Filter, CheckCircle, Clock, PlayCircle, LayoutGrid } from "lucide-react";

interface TaskListProps {
  tasks: Task[];
  onStatusChange: (id: string, status: TaskStatus) => void;
  onDelete: (id: string) => void;
  isLoading?: boolean;
}

export function TaskList({ tasks, onStatusChange, onDelete, isLoading }: TaskListProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<TaskStatus | "All">("All");

  const filteredTasks = useMemo(() => {
    return tasks.filter(task => {
      const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           task.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = statusFilter === "All" || task.status === statusFilter;
      
      return matchesSearch && matchesStatus;
    });
  }, [tasks, searchQuery, statusFilter]);

  const taskCounts = useMemo(() => {
    return tasks.reduce((acc, task) => {
      acc[task.status] = (acc[task.status] || 0) + 1;
      return acc;
    }, {} as Record<TaskStatus, number>);
  }, [tasks]);

  const getStatusIcon = (status: TaskStatus) => {
    switch (status) {
      case "Pending": return Clock;
      case "InProgress": return PlayCircle;
      case "Completed": return CheckCircle;
    }
  };

  if (isLoading) {
    return (
      <Card className="bg-gradient-card border-border/50">
        <CardContent className="flex items-center justify-center py-12">
          <div className="flex items-center gap-2 text-muted-foreground">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary"></div>
            Loading tasks...
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="bg-gradient-card border-border/50 shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-foreground">
            <LayoutGrid className="w-5 h-5" />
            Task Management
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Search and Filter */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Search tasks..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 transition-smooth"
              />
            </div>
            
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-muted-foreground" />
              <Select value={statusFilter} onValueChange={(value: TaskStatus | "All") => setStatusFilter(value)}>
                <SelectTrigger className="w-[180px] transition-smooth">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent className="bg-popover/95 backdrop-blur-sm border-border/50">
                  <SelectItem value="All">All Tasks</SelectItem>
                  <SelectItem value="Pending">Pending</SelectItem>
                  <SelectItem value="InProgress">In Progress</SelectItem>
                  <SelectItem value="Completed">Completed</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Task Summary */}
          <div className="flex flex-wrap gap-2">
            <Badge variant="outline" className="bg-muted/20 border-border/50">
              Total: {tasks.length}
            </Badge>
            {(["Pending", "InProgress", "Completed"] as TaskStatus[]).map(status => {
              const Icon = getStatusIcon(status);
              const count = taskCounts[status] || 0;
              return (
                <Badge 
                  key={status} 
                  variant="outline" 
                  className="bg-muted/20 border-border/50"
                >
                  <Icon className="w-3 h-3 mr-1" />
                  {status === "InProgress" ? "In Progress" : status}: {count}
                </Badge>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Task Grid */}
      {filteredTasks.length === 0 ? (
        <Card className="bg-gradient-card border-border/50">
          <CardContent className="flex flex-col items-center justify-center py-12 text-center">
            <div className="w-16 h-16 rounded-full bg-muted/20 flex items-center justify-center mb-4">
              <Search className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">
              {searchQuery || statusFilter !== "All" ? "No tasks found" : "No tasks yet"}
            </h3>
            <p className="text-muted-foreground">
              {searchQuery || statusFilter !== "All" 
                ? "Try adjusting your search or filter criteria" 
                : "Create your first task to get started"
              }
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onStatusChange={onStatusChange}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}