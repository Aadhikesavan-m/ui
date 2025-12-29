import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { DataTable, Column } from "@/components/DataTable";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Plus, Calendar, User, MoreVertical, Edit, Trash2 } from "lucide-react";
import { TaskDialog, Task, TaskFormValues } from "@/components/TaskDialog";
import { DeleteTaskDialog } from "@/components/DeleteTaskDialog";
import { toast } from "sonner";

const initialTasks: Task[] = [
  { id: 1, title: "Follow up with John Smith", description: "", assignee: "Sarah Lee", dueDate: "2024-12-20", priority: "High", completed: false },
  { id: 2, title: "Prepare financial proposal for Emily Davis", description: "", assignee: "Mike Johnson", dueDate: "2024-12-21", priority: "High", completed: false },
  { id: 3, title: "Review investment portfolio", description: "", assignee: "You", dueDate: "2024-12-20", priority: "Medium", completed: false },
  { id: 4, title: "Call Robert Wilson for review meeting", description: "", assignee: "Sarah Lee", dueDate: "2024-12-21", priority: "Medium", completed: true },
  { id: 5, title: "Update CRM with new leads", description: "", assignee: "Mike Johnson", dueDate: "2024-12-22", priority: "Low", completed: false },
];

const priorityColors: Record<string, string> = {
  "High": "bg-destructive/10 text-destructive border-destructive/20",
  "Medium": "bg-accent/10 text-accent border-accent/20",
  "Low": "bg-muted text-muted-foreground border-muted",
};

export default function Tasks() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | undefined>();
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [taskToDelete, setTaskToDelete] = useState<Task | null>(null);

  const handleCreateTask = (data: TaskFormValues) => {
    const newTask: Task = {
      ...data,
      id: Math.max(...tasks.map(t => t.id), 0) + 1,
      completed: false,
    };
    setTasks([...tasks, newTask]);
  };

  const handleUpdateTask = (data: TaskFormValues) => {
    if (!editingTask) return;
    setTasks(tasks.map(task => 
      task.id === editingTask.id 
        ? { ...task, ...data }
        : task
    ));
    setEditingTask(undefined);
  };

  const handleDeleteTask = (task: Task) => {
    setTaskToDelete(task);
    setDeleteDialogOpen(true);
  };

  const confirmDelete = () => {
    if (taskToDelete) {
      setTasks(tasks.filter(t => t.id !== taskToDelete.id));
      toast.success("Task deleted successfully!");
      setTaskToDelete(null);
    }
  };

  const handleToggleComplete = (taskId: number) => {
    setTasks(tasks.map(task =>
      task.id === taskId
        ? { ...task, completed: !task.completed }
        : task
    ));
  };

  const handleEditClick = (task: Task) => {
    setEditingTask(task);
    setDialogOpen(true);
  };

  const handleDialogClose = (open: boolean) => {
    setDialogOpen(open);
    if (!open) {
      setEditingTask(undefined);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    if (date.toDateString() === today.toDateString()) return "Today";
    if (date.toDateString() === tomorrow.toDateString()) return "Tomorrow";
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const columns: Column<Task>[] = [
    {
      key: "completed",
      header: "",
      render: (item) => (
        <Checkbox
          checked={item.completed}
          onCheckedChange={() => handleToggleComplete(item.id)}
        />
      ),
    },
    {
      key: "title",
      header: "Task",
      sortable: true,
      render: (item) => (
        <span className={`font-medium ${item.completed ? 'line-through opacity-60' : ''}`}>
          {item.title}
        </span>
      ),
    },
    {
      key: "assignee",
      header: "Assignee",
      sortable: true,
      filterable: true,
      filterOptions: ["Sarah Lee", "Mike Johnson", "You"],
      render: (item) => (
        <div className="flex items-center gap-1 text-muted-foreground">
          <User className="h-3 w-3" />
          {item.assignee}
        </div>
      ),
    },
    {
      key: "dueDate",
      header: "Due Date",
      sortable: true,
      render: (item) => (
        <div className="flex items-center gap-1 text-muted-foreground">
          <Calendar className="h-3 w-3" />
          {formatDate(item.dueDate)}
        </div>
      ),
    },
    {
      key: "priority",
      header: "Priority",
      sortable: true,
      filterable: true,
      filterOptions: ["High", "Medium", "Low"],
      render: (item) => (
        <Badge variant="outline" className={priorityColors[item.priority]}>
          {item.priority}
        </Badge>
      ),
    },
    {
      key: "actions",
      header: "Actions",
      render: (item) => (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon">
              <MoreVertical className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => handleEditClick(item)}>
              <Edit className="h-4 w-4 mr-2" />
              Edit Task
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => handleDeleteTask(item)}
              className="text-destructive focus:text-destructive"
            >
              <Trash2 className="h-4 w-4 mr-2" />
              Delete Task
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ),
    },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Task Management</h1>
          <p className="text-muted-foreground">Organize and track your team's tasks</p>
        </div>
        <Button
          className="bg-gradient-secondary hover:opacity-90"
          onClick={() => setDialogOpen(true)}
        >
          <Plus className="h-4 w-4 mr-2" />
          Create Task
        </Button>
      </div>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">All Tasks</CardTitle>
        </CardHeader>
        <CardContent>
          <DataTable
            data={tasks}
            columns={columns}
            searchPlaceholder="Search tasks..."
          />
        </CardContent>
      </Card>

      <TaskDialog
        open={dialogOpen}
        onOpenChange={handleDialogClose}
        task={editingTask}
        onSubmit={editingTask ? handleUpdateTask : handleCreateTask}
      />

      <DeleteTaskDialog
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        onConfirm={confirmDelete}
        taskTitle={taskToDelete?.title || ""}
      />
    </div>
  );
}
