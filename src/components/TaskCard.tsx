import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Task, TaskStatus } from "./types/task";
import { MoreHorizontal, Clock, CheckCircle, PlayCircle, Trash2 } from "lucide-react";
import { cn } from "./lib/utils";

interface TaskCardProps {
  task: Task;
  onStatusChange: (id: string, status: TaskStatus) => void;
  onDelete: (id: string) => void;
}

const statusConfig = {
  Pending: {
    label: "Pending",
    icon: Clock,
    className: "bg-gradient-status-pending text-status-pending-foreground",
    variant: "secondary" as const
  },
  InProgress: {
    label: "In Progress", 
    icon: PlayCircle,
    className: "bg-gradient-status-in-progress text-status-in-progress-foreground",
    variant: "secondary" as const
  },
  Completed: {
    label: "Completed",
    icon: CheckCircle,
    className: "bg-gradient-status-completed text-status-completed-foreground", 
    variant: "secondary" as const
  }
};

export function TaskCard({ task, onStatusChange, onDelete }: TaskCardProps) {
  const config = statusConfig[task.status];
  const StatusIcon = config.icon;

  const getNextStatus = (currentStatus: TaskStatus): TaskStatus | null => {
    switch (currentStatus) {
      case "Pending": return "InProgress";
      case "InProgress": return "Completed";
      case "Completed": return null;
      default: return null;
    }
  };

  const nextStatus = getNextStatus(task.status);

  return (
    <Card className="group relative overflow-hidden transition-smooth hover:shadow-elevated border-border/50 bg-gradient-card">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="space-y-1 flex-1">
            <CardTitle className="text-lg font-semibold text-foreground leading-tight">
              {task.title}
            </CardTitle>
            <div className="flex items-center gap-2">
              <Badge className={cn("text-xs font-medium px-2 py-1", config.className)}>
                <StatusIcon className="w-3 h-3 mr-1" />
                {config.label}
              </Badge>
              <span className="text-xs text-muted-foreground">
                {new Date(task.createdAt).toLocaleDateString()}
              </span>
            </div>
          </div>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100 transition-smooth h-8 w-8 p-0">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="bg-popover/95 backdrop-blur-sm border-border/50">
              {nextStatus && (
                <DropdownMenuItem onClick={() => onStatusChange(task.id, nextStatus)}>
                  <PlayCircle className="mr-2 h-4 w-4" />
                  Mark as {statusConfig[nextStatus].label}
                </DropdownMenuItem>
              )}
              <DropdownMenuItem 
                onClick={() => onDelete(task.id)}
                className="text-destructive focus:text-destructive"
              >
                <Trash2 className="mr-2 h-4 w-4" />
                Delete Task
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardHeader>
      
      <CardContent className="pt-0">
        <CardDescription className="text-sm text-muted-foreground leading-relaxed">
          {task.description}
        </CardDescription>
        
        {nextStatus && (
          <div className="mt-4">
            <Button 
              onClick={() => onStatusChange(task.id, nextStatus)}
              size="sm"
              className="bg-gradient-primary hover:opacity-90 transition-smooth shadow-primary/20"
            >
              <StatusIcon className="w-4 h-4 mr-2" />
              Mark as {statusConfig[nextStatus].label}
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}