import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DataTable, Column } from "@/components/DataTable";
import { Building, MapPin, Briefcase, Users, Plus } from "lucide-react";

interface Branch {
  id: string;
  name: string;
  code: string;
  address: string;
  manager: string;
  status: string;
}

interface Designation {
  id: string;
  title: string;
  level: string;
  department: string;
  count: number;
}

interface Location {
  id: string;
  city: string;
  state: string;
  region: string;
  branches: number;
}

interface Employee {
  id: string;
  name: string;
  empId: string;
  designation: string;
  branch: string;
  status: string;
}

const mockBranches: Branch[] = [
  { id: "1", name: "Mumbai Main", code: "MUM001", address: "123 MG Road, Mumbai", manager: "Rajesh Kumar", status: "Active" },
  { id: "2", name: "Delhi Central", code: "DEL001", address: "456 Connaught Place, Delhi", manager: "Priya Singh", status: "Active" },
  { id: "3", name: "Bangalore Tech", code: "BLR001", address: "789 MG Road, Bangalore", manager: "Amit Patel", status: "Active" },
];

const mockDesignations: Designation[] = [
  { id: "1", title: "Financial Advisor", level: "Junior", department: "Sales", count: 25 },
  { id: "2", title: "Senior Advisor", level: "Senior", department: "Sales", count: 15 },
  { id: "3", title: "Branch Manager", level: "Manager", department: "Operations", count: 8 },
  { id: "4", title: "Team Lead", level: "Lead", department: "Sales", count: 12 },
];

const mockLocations: Location[] = [
  { id: "1", city: "Mumbai", state: "Maharashtra", region: "West", branches: 5 },
  { id: "2", city: "Delhi", state: "Delhi", region: "North", branches: 3 },
  { id: "3", city: "Bangalore", state: "Karnataka", region: "South", branches: 4 },
  { id: "4", city: "Chennai", state: "Tamil Nadu", region: "South", branches: 2 },
];

const mockEmployees: Employee[] = [
  { id: "1", name: "Rahul Sharma", empId: "EMP001", designation: "Financial Advisor", branch: "Mumbai Main", status: "Active" },
  { id: "2", name: "Priya Patel", empId: "EMP002", designation: "Senior Advisor", branch: "Delhi Central", status: "Active" },
  { id: "3", name: "Amit Kumar", empId: "EMP003", designation: "Team Lead", branch: "Bangalore Tech", status: "Active" },
];

const MasterData = () => {
  const branchColumns: Column<Branch>[] = [
    { key: "name", header: "Branch Name", sortable: true, render: (item) => <span className="font-medium">{item.name}</span> },
    { key: "code", header: "Code", sortable: true },
    { key: "address", header: "Address", sortable: true },
    { key: "manager", header: "Manager", sortable: true },
    {
      key: "status",
      header: "Status",
      sortable: true,
      filterable: true,
      filterOptions: ["Active", "Inactive"],
      render: (item) => (
        <span className="px-2 py-1 rounded-full text-xs bg-green-500/10 text-green-500">
          {item.status}
        </span>
      ),
    },
    {
      key: "actions",
      header: "Actions",
      render: () => <Button variant="outline" size="sm">Edit</Button>,
    },
  ];

  const designationColumns: Column<Designation>[] = [
    { key: "title", header: "Title", sortable: true, render: (item) => <span className="font-medium">{item.title}</span> },
    {
      key: "level",
      header: "Level",
      sortable: true,
      filterable: true,
      filterOptions: ["Junior", "Senior", "Lead", "Manager"],
    },
    {
      key: "department",
      header: "Department",
      sortable: true,
      filterable: true,
      filterOptions: ["Sales", "Operations", "HR", "Finance"],
    },
    { key: "count", header: "Employees", sortable: true },
    {
      key: "actions",
      header: "Actions",
      render: () => <Button variant="outline" size="sm">Edit</Button>,
    },
  ];

  const locationColumns: Column<Location>[] = [
    { key: "city", header: "City", sortable: true, render: (item) => <span className="font-medium">{item.city}</span> },
    { key: "state", header: "State", sortable: true },
    {
      key: "region",
      header: "Region",
      sortable: true,
      filterable: true,
      filterOptions: ["North", "South", "East", "West"],
    },
    { key: "branches", header: "Branches", sortable: true },
    {
      key: "actions",
      header: "Actions",
      render: () => <Button variant="outline" size="sm">Edit</Button>,
    },
  ];

  const employeeColumns: Column<Employee>[] = [
    { key: "name", header: "Name", sortable: true, render: (item) => <span className="font-medium">{item.name}</span> },
    { key: "empId", header: "Employee ID", sortable: true },
    {
      key: "designation",
      header: "Designation",
      sortable: true,
      filterable: true,
      filterOptions: ["Financial Advisor", "Senior Advisor", "Team Lead", "Branch Manager"],
    },
    {
      key: "branch",
      header: "Branch",
      sortable: true,
      filterable: true,
      filterOptions: ["Mumbai Main", "Delhi Central", "Bangalore Tech"],
    },
    {
      key: "status",
      header: "Status",
      sortable: true,
      filterable: true,
      filterOptions: ["Active", "Inactive"],
      render: (item) => (
        <span className="px-2 py-1 rounded-full text-xs bg-green-500/10 text-green-500">
          {item.status}
        </span>
      ),
    },
    {
      key: "actions",
      header: "Actions",
      render: () => <Button variant="outline" size="sm">Edit</Button>,
    },
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Master Data</h1>
          <p className="text-muted-foreground">Manage organizational master data</p>
        </div>
      </div>

      <Tabs defaultValue="branches" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4 lg:w-auto lg:inline-grid">
          <TabsTrigger value="branches" className="gap-2">
            <Building className="h-4 w-4 hidden sm:block" />
            Branches
          </TabsTrigger>
          <TabsTrigger value="designations" className="gap-2">
            <Briefcase className="h-4 w-4 hidden sm:block" />
            Designations
          </TabsTrigger>
          <TabsTrigger value="locations" className="gap-2">
            <MapPin className="h-4 w-4 hidden sm:block" />
            Locations
          </TabsTrigger>
          <TabsTrigger value="employees" className="gap-2">
            <Users className="h-4 w-4 hidden sm:block" />
            Employees
          </TabsTrigger>
        </TabsList>

        <TabsContent value="branches">
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">Branches</CardTitle>
                <Button className="gap-2">
                  <Plus className="h-4 w-4" />
                  Add
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <DataTable data={mockBranches} columns={branchColumns} searchPlaceholder="Search branches..." />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="designations">
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">Designations</CardTitle>
                <Button className="gap-2">
                  <Plus className="h-4 w-4" />
                  Add
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <DataTable data={mockDesignations} columns={designationColumns} searchPlaceholder="Search designations..." />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="locations">
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">Locations</CardTitle>
                <Button className="gap-2">
                  <Plus className="h-4 w-4" />
                  Add
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <DataTable data={mockLocations} columns={locationColumns} searchPlaceholder="Search locations..." />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="employees">
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">Employees</CardTitle>
                <Button className="gap-2">
                  <Plus className="h-4 w-4" />
                  Add
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <DataTable data={mockEmployees} columns={employeeColumns} searchPlaceholder="Search employees..." />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default MasterData;
