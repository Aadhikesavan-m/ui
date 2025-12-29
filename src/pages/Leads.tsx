import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DataTable, Column } from "@/components/DataTable";
import { Phone, Mail, MoreVertical } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { AddLeadDialog } from "@/components/AddLeadDialog";

interface Lead {
  id: number;
  name: string;
  email: string;
  phone: string;
  status: string;
  value: string;
  source: string;
}

const leads: Lead[] = [
  { id: 1, name: "John Smith", email: "john@example.com", phone: "+1 234-567-8901", status: "New", value: "$50,000", source: "Website" },
  { id: 2, name: "Sarah Johnson", email: "sarah@example.com", phone: "+1 234-567-8902", status: "Contacted", value: "$75,000", source: "Referral" },
  { id: 3, name: "Michael Brown", email: "michael@example.com", phone: "+1 234-567-8903", status: "Qualified", value: "$120,000", source: "Cold Call" },
  { id: 4, name: "Emily Davis", email: "emily@example.com", phone: "+1 234-567-8904", status: "Proposal", value: "$95,000", source: "LinkedIn" },
  { id: 5, name: "Robert Wilson", email: "robert@example.com", phone: "+1 234-567-8905", status: "Negotiation", value: "$200,000", source: "Website" },
];

const statusColors: Record<string, string> = {
  "New": "bg-primary/10 text-primary border-primary/20",
  "Contacted": "bg-accent/10 text-accent border-accent/20",
  "Qualified": "bg-secondary/10 text-secondary border-secondary/20",
  "Proposal": "bg-warning/10 text-warning border-warning/20",
  "Negotiation": "bg-success/10 text-success border-success/20",
};

export default function Leads() {
  const columns: Column<Lead>[] = [
    {
      key: "name",
      header: "Name",
      sortable: true,
      render: (item) => <span className="font-medium">{item.name}</span>,
    },
    {
      key: "email",
      header: "Contact",
      sortable: true,
      render: (item) => (
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2 text-sm">
            <Mail className="h-3 w-3 text-muted-foreground" />
            {item.email}
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Phone className="h-3 w-3" />
            {item.phone}
          </div>
        </div>
      ),
    },
    {
      key: "status",
      header: "Status",
      sortable: true,
      filterable: true,
      filterOptions: ["New", "Contacted", "Qualified", "Proposal", "Negotiation"],
      render: (item) => (
        <Badge variant="outline" className={statusColors[item.status]}>
          {item.status}
        </Badge>
      ),
    },
    {
      key: "value",
      header: "Value",
      sortable: true,
      render: (item) => <span className="font-semibold">{item.value}</span>,
    },
    {
      key: "source",
      header: "Source",
      sortable: true,
      filterable: true,
      filterOptions: ["Website", "Referral", "Cold Call", "LinkedIn"],
    },
    {
      key: "actions",
      header: "Actions",
      render: () => (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon">
              <MoreVertical className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="bg-popover z-50">
            <DropdownMenuItem>View Details</DropdownMenuItem>
            <DropdownMenuItem>Assign Task</DropdownMenuItem>
            <DropdownMenuItem>Schedule Call</DropdownMenuItem>
            <DropdownMenuItem>Edit Lead</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ),
    },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Lead Management</h1>
          <p className="text-muted-foreground">Manage and track your sales leads</p>
        </div>
        <AddLeadDialog />
      </div>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">All Leads</CardTitle>
        </CardHeader>
        <CardContent>
          <DataTable
            data={leads}
            columns={columns}
            searchPlaceholder="Search leads..."
          />
        </CardContent>
      </Card>
    </div>
  );
}
