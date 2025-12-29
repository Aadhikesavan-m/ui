import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DataTable, Column } from "@/components/DataTable";
import { Plus, Phone, Mail, MapPin } from "lucide-react";

interface Prospect {
  id: string;
  name: string;
  mobile: string;
  email: string;
  location: string;
  source: string;
  status: string;
  createdAt: string;
}

const mockProspects: Prospect[] = [
  {
    id: "1",
    name: "Suresh Reddy",
    mobile: "9876543220",
    email: "suresh.reddy@email.com",
    location: "Chennai",
    source: "Referral",
    status: "New",
    createdAt: "2024-01-18",
  },
  {
    id: "2",
    name: "Kavitha Nair",
    mobile: "9876543221",
    email: "kavitha.nair@email.com",
    location: "Kochi",
    source: "Website",
    status: "Contacted",
    createdAt: "2024-01-17",
  },
  {
    id: "3",
    name: "Ramesh Iyer",
    mobile: "9876543222",
    email: "ramesh.iyer@email.com",
    location: "Bangalore",
    source: "Campaign",
    status: "Interested",
    createdAt: "2024-01-16",
  },
  {
    id: "4",
    name: "Deepa Sharma",
    mobile: "9876543223",
    email: "deepa.sharma@email.com",
    location: "Delhi",
    source: "Walk-in",
    status: "Follow-up",
    createdAt: "2024-01-15",
  },
];

const getStatusColor = (status: string) => {
  switch (status) {
    case "New":
      return "bg-blue-500/10 text-blue-500";
    case "Contacted":
      return "bg-yellow-500/10 text-yellow-500";
    case "Interested":
      return "bg-green-500/10 text-green-500";
    case "Follow-up":
      return "bg-purple-500/10 text-purple-500";
    default:
      return "bg-muted text-muted-foreground";
  }
};

const Prospects = () => {
  const [prospects] = useState(mockProspects);

  const columns: Column<Prospect>[] = [
    {
      key: "name",
      header: "Name",
      sortable: true,
      render: (item) => <span className="font-medium">{item.name}</span>,
    },
    {
      key: "mobile",
      header: "Contact",
      sortable: true,
      render: (item) => (
        <div className="flex flex-col gap-1">
          <span className="flex items-center gap-1 text-sm">
            <Phone className="h-3 w-3" />
            {item.mobile}
          </span>
          <span className="flex items-center gap-1 text-xs text-muted-foreground">
            <Mail className="h-3 w-3" />
            {item.email}
          </span>
        </div>
      ),
    },
    {
      key: "location",
      header: "Location",
      sortable: true,
      filterable: true,
      filterOptions: ["Chennai", "Kochi", "Bangalore", "Delhi"],
      render: (item) => (
        <span className="flex items-center gap-1">
          <MapPin className="h-3 w-3" />
          {item.location}
        </span>
      ),
    },
    {
      key: "source",
      header: "Source",
      sortable: true,
      filterable: true,
      filterOptions: ["Referral", "Website", "Campaign", "Walk-in"],
    },
    {
      key: "status",
      header: "Status",
      sortable: true,
      filterable: true,
      filterOptions: ["New", "Contacted", "Interested", "Follow-up"],
      render: (item) => (
        <Badge className={getStatusColor(item.status)}>{item.status}</Badge>
      ),
    },
    {
      key: "createdAt",
      header: "Created",
      sortable: true,
    },
    {
      key: "actions",
      header: "Actions",
      render: () => (
        <Button variant="outline" size="sm">
          View
        </Button>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Prospect Customers</h1>
          <p className="text-muted-foreground">Manage and track potential customers</p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Add Prospect
        </Button>
      </div>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">All Prospects</CardTitle>
        </CardHeader>
        <CardContent>
          <DataTable
            data={prospects}
            columns={columns}
            searchPlaceholder="Search by name, mobile, email..."
          />
        </CardContent>
      </Card>
    </div>
  );
};

export default Prospects;
