import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Plus, Trash2, Edit, MapPin, Users, DollarSign } from "lucide-react";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

interface Franchise {
  id: string;
  name: string;
  location: string;
  manager: string;
  employees: number;
  revenue: string;
  status: "active" | "inactive";
}

const mockFranchises: Franchise[] = [
  { id: "1", name: "Downtown Branch", location: "New York, NY", manager: "Sarah Johnson", employees: 15, revenue: "$450K", status: "active" },
  { id: "2", name: "West Side Office", location: "Los Angeles, CA", manager: "Michael Chen", employees: 12, revenue: "$380K", status: "active" },
  { id: "3", name: "North Branch", location: "Chicago, IL", manager: "Emily Rodriguez", employees: 10, revenue: "$320K", status: "active" },
  { id: "4", name: "East Coast Hub", location: "Boston, MA", manager: "David Wilson", employees: 8, revenue: "$280K", status: "inactive" },
];

export default function FranchiseManagement() {
  const [franchises, setFranchises] = useState<Franchise[]>(mockFranchises);
  const [isOpen, setIsOpen] = useState(false);
  const [newFranchise, setNewFranchise] = useState<Partial<Franchise>>({
    status: "active"
  });

  const handleAdd = () => {
    if (!newFranchise.name || !newFranchise.location) return;
    const franchise: Franchise = {
      id: Date.now().toString(),
      name: newFranchise.name,
      location: newFranchise.location,
      manager: newFranchise.manager || "TBD",
      employees: newFranchise.employees || 0,
      revenue: newFranchise.revenue || "$0",
      status: newFranchise.status as "active" || "active"
    };
    setFranchises([...franchises, franchise]);
    setNewFranchise({ status: "active" });
    setIsOpen(false);
  };

  const handleDelete = (id: string) => {
    setFranchises(franchises.filter(f => f.id !== id));
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground">Franchise Management</h1>
          <p className="text-sm sm:text-base text-muted-foreground mt-1">Manage branches and franchise locations</p>
        </div>
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button className="bg-gradient-primary hover:opacity-90 w-full sm:w-auto">
              <Plus className="h-4 w-4 mr-2" />
              Add Franchise
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Franchise</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 pt-4">
              <div className="space-y-2">
                <Label>Franchise Name</Label>
                <Input 
                  placeholder="Enter franchise name"
                  value={newFranchise.name || ""}
                  onChange={(e) => setNewFranchise({...newFranchise, name: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <Label>Location</Label>
                <Input 
                  placeholder="City, State"
                  value={newFranchise.location || ""}
                  onChange={(e) => setNewFranchise({...newFranchise, location: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <Label>Manager Name</Label>
                <Input 
                  placeholder="Manager name"
                  value={newFranchise.manager || ""}
                  onChange={(e) => setNewFranchise({...newFranchise, manager: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Employees</Label>
                  <Input 
                    type="number"
                    placeholder="0"
                    value={newFranchise.employees || ""}
                    onChange={(e) => setNewFranchise({...newFranchise, employees: parseInt(e.target.value)})}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Monthly Revenue</Label>
                  <Input 
                    placeholder="$0"
                    value={newFranchise.revenue || ""}
                    onChange={(e) => setNewFranchise({...newFranchise, revenue: e.target.value})}
                  />
                </div>
              </div>
              <Button onClick={handleAdd} className="w-full bg-gradient-primary hover:opacity-90">
                Add Franchise
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
        <Card className="p-4 sm:p-6">
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="p-2 sm:p-3 bg-primary/10 rounded-lg flex-shrink-0">
              <MapPin className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
            </div>
            <div className="min-w-0">
              <p className="text-xs sm:text-sm text-muted-foreground">Total Franchises</p>
              <p className="text-xl sm:text-2xl font-bold">{franchises.length}</p>
            </div>
          </div>
        </Card>
        <Card className="p-4 sm:p-6">
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="p-2 sm:p-3 bg-secondary/10 rounded-lg flex-shrink-0">
              <Users className="h-5 w-5 sm:h-6 sm:w-6 text-secondary" />
            </div>
            <div className="min-w-0">
              <p className="text-xs sm:text-sm text-muted-foreground">Total Employees</p>
              <p className="text-xl sm:text-2xl font-bold">{franchises.reduce((acc, f) => acc + f.employees, 0)}</p>
            </div>
          </div>
        </Card>
        <Card className="p-4 sm:p-6">
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="p-2 sm:p-3 bg-accent/10 rounded-lg flex-shrink-0">
              <DollarSign className="h-5 w-5 sm:h-6 sm:w-6 text-accent" />
            </div>
            <div className="min-w-0">
              <p className="text-xs sm:text-sm text-muted-foreground">Active Branches</p>
              <p className="text-xl sm:text-2xl font-bold">{franchises.filter(f => f.status === "active").length}</p>
            </div>
          </div>
        </Card>
      </div>

      <Card className="p-3 sm:p-6">
        {/* Mobile Card View */}
        <div className="block md:hidden space-y-3">
          {franchises.map((franchise) => (
            <Card key={franchise.id} className="p-4">
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-sm">{franchise.name}</h3>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                      <MapPin className="h-3 w-3 flex-shrink-0" />
                      <span className="truncate">{franchise.location}</span>
                    </div>
                  </div>
                  {franchise.status === "active" ? (
                    <Badge className="bg-secondary/20 text-secondary border-secondary/40 text-xs">Active</Badge>
                  ) : (
                    <Badge variant="outline" className="text-muted-foreground text-xs">Inactive</Badge>
                  )}
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <span className="text-muted-foreground">Manager:</span>
                    <p className="font-medium truncate">{franchise.manager}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Revenue:</span>
                    <p className="font-semibold text-secondary">{franchise.revenue}</p>
                  </div>
                  <div className="col-span-2">
                    <span className="text-muted-foreground">Employees: </span>
                    <span className="font-medium">{franchise.employees}</span>
                  </div>
                </div>
                <div className="flex gap-2 pt-2 border-t">
                  <Button variant="ghost" size="sm" className="flex-1">
                    <Edit className="h-4 w-4 mr-1" />
                    Edit
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    className="flex-1 text-destructive hover:text-destructive"
                    onClick={() => handleDelete(franchise.id)}
                  >
                    <Trash2 className="h-4 w-4 mr-1" />
                    Delete
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Desktop Table View */}
        <div className="hidden md:block overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Franchise Name</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Manager</TableHead>
                <TableHead>Employees</TableHead>
                <TableHead>Revenue</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {franchises.map((franchise) => (
                <TableRow key={franchise.id}>
                  <TableCell className="font-medium">{franchise.name}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-muted-foreground" />
                      {franchise.location}
                    </div>
                  </TableCell>
                  <TableCell>{franchise.manager}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-muted-foreground" />
                      {franchise.employees}
                    </div>
                  </TableCell>
                  <TableCell className="font-semibold text-secondary">{franchise.revenue}</TableCell>
                  <TableCell>
                    {franchise.status === "active" ? (
                      <Badge className="bg-secondary/20 text-secondary border-secondary/40">Active</Badge>
                    ) : (
                      <Badge variant="outline" className="text-muted-foreground">Inactive</Badge>
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="ghost" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => handleDelete(franchise.id)}
                        className="text-destructive hover:text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </Card>
    </div>
  );
}
