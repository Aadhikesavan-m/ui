import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Search, BarChart3, Edit, Trash2, Download } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

interface Report {
  id: string;
  name: string;
  type: string;
  category: string;
  description: string;
  frequency: string;
  format: string;
  status: "active" | "inactive";
}

export default function ReportMaster() {
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [editingReport, setEditingReport] = useState<Report | null>(null);
  const [reports, setReports] = useState<Report[]>([
    {
      id: "1",
      name: "Sales Performance Report",
      type: "Analytics",
      category: "Sales",
      description: "Monthly sales performance metrics and trends",
      frequency: "Monthly",
      format: "PDF",
      status: "active",
    },
    {
      id: "2",
      name: "Lead Conversion Report",
      type: "Operational",
      category: "Marketing",
      description: "Lead to customer conversion tracking",
      frequency: "Weekly",
      format: "Excel",
      status: "active",
    },
    {
      id: "3",
      name: "Financial Planning Summary",
      type: "Summary",
      category: "Financial",
      description: "Client financial planning overview",
      frequency: "Quarterly",
      format: "PDF",
      status: "active",
    },
    {
      id: "4",
      name: "Compliance Audit Report",
      type: "Compliance",
      category: "Legal",
      description: "Regulatory compliance status report",
      frequency: "Quarterly",
      format: "PDF",
      status: "active",
    },
  ]);

  const [formData, setFormData] = useState({
    name: "",
    type: "",
    category: "",
    description: "",
    frequency: "",
    format: "",
    status: "active" as "active" | "inactive",
  });

  const filteredReports = reports.filter(
    (report) =>
      report.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      report.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
      report.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSubmit = () => {
    if (!formData.name || !formData.type || !formData.category) {
      toast({
        title: "Error",
        description: "Please fill in all required fields",
        variant: "destructive",
      });
      return;
    }

    if (editingReport) {
      setReports(
        reports.map((report) =>
          report.id === editingReport.id ? { ...report, ...formData } : report
        )
      );
      toast({ title: "Success", description: "Report updated successfully" });
    } else {
      const newReport = {
        id: Date.now().toString(),
        ...formData,
      };
      setReports([...reports, newReport]);
      toast({ title: "Success", description: "Report added successfully" });
    }

    resetForm();
  };

  const handleEdit = (report: Report) => {
    setEditingReport(report);
    setFormData({
      name: report.name,
      type: report.type,
      category: report.category,
      description: report.description,
      frequency: report.frequency,
      format: report.format,
      status: report.status,
    });
    setIsAddDialogOpen(true);
  };

  const handleDelete = (id: string) => {
    setReports(reports.filter((report) => report.id !== id));
    toast({ title: "Success", description: "Report deleted successfully" });
  };

  const handleGenerate = (reportName: string) => {
    toast({
      title: "Generating Report",
      description: `${reportName} is being generated...`,
    });
  };

  const resetForm = () => {
    setFormData({
      name: "",
      type: "",
      category: "",
      description: "",
      frequency: "",
      format: "",
      status: "active",
    });
    setEditingReport(null);
    setIsAddDialogOpen(false);
  };

  return (
    <div className="space-y-4 sm:space-y-6 animate-fade-in p-4 sm:p-0">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground">Report Master</h1>
          <p className="text-muted-foreground text-sm sm:text-base mt-1">
            Manage report templates and configurations
          </p>
        </div>
        <Button onClick={() => setIsAddDialogOpen(true)} className="w-full sm:w-auto">
          <Plus className="h-4 w-4 mr-2" />
          Add Report
        </Button>
      </div>

      <Card className="p-3 sm:p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search reports..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
      </Card>

      <div className="grid grid-cols-1 gap-4">
        {filteredReports.map((report) => (
          <Card key={report.id} className="p-4">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-3 flex-1 min-w-0">
                <div className="p-2 bg-primary/10 rounded-lg shrink-0">
                  <BarChart3 className="h-5 w-5 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-base sm:text-lg truncate">{report.name}</h3>
                  <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2 mt-1">
                    <span className="text-xs sm:text-sm text-muted-foreground">{report.type}</span>
                    <span className="hidden sm:inline text-muted-foreground">•</span>
                    <span className="text-xs sm:text-sm text-muted-foreground">
                      {report.category}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-muted-foreground mt-2 line-clamp-2">
                    {report.description}
                  </p>
                  <div className="flex flex-wrap items-center gap-2 mt-2">
                    <span className="text-xs px-2 py-1 bg-secondary rounded-full">
                      {report.frequency}
                    </span>
                    <span className="text-xs px-2 py-1 bg-secondary rounded-full">
                      {report.format}
                    </span>
                    <span
                      className={`text-xs px-2 py-1 rounded-full ${
                        report.status === "active"
                          ? "bg-green-500/10 text-green-500"
                          : "bg-red-500/10 text-red-500"
                      }`}
                    >
                      {report.status}
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-2 shrink-0">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleGenerate(report.name)}
                  className="h-8 w-8 sm:w-auto p-0 sm:px-3"
                >
                  <Download className="h-4 w-4" />
                  <span className="hidden sm:inline ml-2">Generate</span>
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleEdit(report)}
                  className="h-8 w-8 sm:w-auto p-0 sm:px-3"
                >
                  <Edit className="h-4 w-4" />
                  <span className="hidden sm:inline ml-2">Edit</span>
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleDelete(report.id)}
                  className="h-8 w-8 sm:w-auto p-0 sm:px-3 text-destructive hover:text-destructive"
                >
                  <Trash2 className="h-4 w-4" />
                  <span className="hidden sm:inline ml-2">Delete</span>
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent className="max-w-[95vw] sm:max-w-md max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editingReport ? "Edit Report" : "Add New Report"}</DialogTitle>
            <DialogDescription>
              {editingReport ? "Update report configuration" : "Create a new report template"}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Report Name *</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Enter report name"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="type">Type *</Label>
              <Select
                value={formData.type}
                onValueChange={(value) => setFormData({ ...formData, type: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Analytics">Analytics</SelectItem>
                  <SelectItem value="Operational">Operational</SelectItem>
                  <SelectItem value="Summary">Summary</SelectItem>
                  <SelectItem value="Compliance">Compliance</SelectItem>
                  <SelectItem value="Financial">Financial</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="category">Category *</Label>
              <Select
                value={formData.category}
                onValueChange={(value) => setFormData({ ...formData, category: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Sales">Sales</SelectItem>
                  <SelectItem value="Marketing">Marketing</SelectItem>
                  <SelectItem value="Financial">Financial</SelectItem>
                  <SelectItem value="Legal">Legal</SelectItem>
                  <SelectItem value="Operations">Operations</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Enter description"
                rows={3}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="frequency">Frequency</Label>
              <Select
                value={formData.frequency}
                onValueChange={(value) => setFormData({ ...formData, frequency: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select frequency" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Daily">Daily</SelectItem>
                  <SelectItem value="Weekly">Weekly</SelectItem>
                  <SelectItem value="Monthly">Monthly</SelectItem>
                  <SelectItem value="Quarterly">Quarterly</SelectItem>
                  <SelectItem value="Yearly">Yearly</SelectItem>
                  <SelectItem value="On-Demand">On-Demand</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="format">Format</Label>
              <Select
                value={formData.format}
                onValueChange={(value) => setFormData({ ...formData, format: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select format" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="PDF">PDF</SelectItem>
                  <SelectItem value="Excel">Excel</SelectItem>
                  <SelectItem value="CSV">CSV</SelectItem>
                  <SelectItem value="HTML">HTML</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="status">Status</Label>
              <Select
                value={formData.status}
                onValueChange={(value: "active" | "inactive") =>
                  setFormData({ ...formData, status: value })
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter className="flex-col sm:flex-row gap-2">
            <Button variant="outline" onClick={resetForm} className="w-full sm:w-auto">
              Cancel
            </Button>
            <Button onClick={handleSubmit} className="w-full sm:w-auto">
              {editingReport ? "Update" : "Add"} Report
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
