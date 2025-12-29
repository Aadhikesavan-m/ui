import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DataTable, Column } from "@/components/DataTable";
import { Calendar, User, FileText, Clock } from "lucide-react";

interface FollowUp {
  id: number;
  client: string;
  topic: string;
  dueDate: string;
  status: string;
  priority: string;
}

const followUps: FollowUp[] = [
  { id: 1, client: "John Smith", topic: "Investment Review", dueDate: "Today", status: "Pending", priority: "High" },
  { id: 2, client: "Sarah Johnson", topic: "Portfolio Rebalancing", dueDate: "Tomorrow", status: "Pending", priority: "High" },
  { id: 3, client: "Michael Brown", topic: "Retirement Planning Update", dueDate: "Dec 20", status: "Scheduled", priority: "Medium" },
  { id: 4, client: "Emily Davis", topic: "Tax Planning Discussion", dueDate: "Dec 21", status: "Completed", priority: "Medium" },
  { id: 5, client: "Robert Wilson", topic: "Estate Planning Review", dueDate: "Dec 22", status: "Overdue", priority: "High" },
];

const statusColors: Record<string, string> = {
  "Pending": "bg-accent/10 text-accent border-accent/20",
  "Scheduled": "bg-primary/10 text-primary border-primary/20",
  "Completed": "bg-success/10 text-success border-success/20",
  "Overdue": "bg-destructive/10 text-destructive border-destructive/20",
};

export default function FollowUps() {
  const columns: Column<FollowUp>[] = [
    {
      key: "topic",
      header: "Topic",
      sortable: true,
      render: (item) => <span className="font-semibold">{item.topic}</span>,
    },
    {
      key: "client",
      header: "Client",
      sortable: true,
      render: (item) => (
        <div className="flex items-center gap-1 text-muted-foreground">
          <User className="h-3 w-3" />
          {item.client}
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
          {item.dueDate}
        </div>
      ),
    },
    {
      key: "status",
      header: "Status",
      sortable: true,
      filterable: true,
      filterOptions: ["Pending", "Scheduled", "Completed", "Overdue"],
      render: (item) => (
        <Badge variant="outline" className={statusColors[item.status]}>
          {item.status}
        </Badge>
      ),
    },
    {
      key: "priority",
      header: "Priority",
      sortable: true,
      filterable: true,
      filterOptions: ["High", "Medium", "Low"],
      render: (item) => (
        <Badge variant="outline" className={
          item.priority === "High"
            ? "border-destructive/20 text-destructive"
            : "border-accent/20 text-accent"
        }>
          {item.priority} Priority
        </Badge>
      ),
    },
    {
      key: "actions",
      header: "Actions",
      render: () => (
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <FileText className="h-4 w-4 mr-1" />
            View
          </Button>
          <Button size="sm" className="bg-gradient-primary hover:opacity-90">
            <Clock className="h-4 w-4 mr-1" />
            Schedule
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Customer Follow-ups</h1>
        <p className="text-muted-foreground">Track and manage client follow-up activities</p>
      </div>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">All Follow-ups</CardTitle>
        </CardHeader>
        <CardContent>
          <DataTable
            data={followUps}
            columns={columns}
            searchPlaceholder="Search follow-ups..."
          />
        </CardContent>
      </Card>
    </div>
  );
}
