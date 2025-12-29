import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Plus, Trash2, Edit, Save, X } from "lucide-react";
import { useState } from "react";

interface CustomField {
  id: string;
  name: string;
  module: string;
  type: string;
  required: boolean;
  options?: string;
}

const mockFields: CustomField[] = [
  { id: "1", name: "Source", module: "Leads", type: "dropdown", required: true, options: "Website,Referral,Social Media" },
  { id: "2", name: "Investment Interest", module: "Leads", type: "text", required: false },
  { id: "3", name: "Risk Profile", module: "Financial Planning", type: "dropdown", required: true, options: "Conservative,Moderate,Aggressive" },
  { id: "4", name: "Priority Level", module: "Tasks", type: "dropdown", required: true, options: "Low,Medium,High" },
];

export default function CustomFields() {
  const [fields, setFields] = useState<CustomField[]>(mockFields);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [newField, setNewField] = useState<Partial<CustomField>>({
    module: "Leads",
    type: "text",
    required: false
  });

  const handleDelete = (id: string) => {
    setFields(fields.filter(f => f.id !== id));
  };

  const handleAdd = () => {
    if (!newField.name) return;
    const field: CustomField = {
      id: Date.now().toString(),
      name: newField.name,
      module: newField.module || "Leads",
      type: newField.type || "text",
      required: newField.required || false,
      options: newField.options
    };
    setFields([...fields, field]);
    setNewField({ module: "Leads", type: "text", required: false });
    setIsAdding(false);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground">Custom Fields</h1>
          <p className="text-sm sm:text-base text-muted-foreground mt-1">Manage custom fields for different modules</p>
        </div>
        <Button 
          onClick={() => setIsAdding(true)}
          className="bg-gradient-primary hover:opacity-90 w-full sm:w-auto"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Field
        </Button>
      </div>

      <Card className="p-3 sm:p-6">
        {isAdding && (
          <div className="mb-4 sm:mb-6 p-3 sm:p-4 border border-border rounded-lg bg-muted/30">
            <h3 className="font-semibold mb-3 sm:mb-4 text-sm sm:text-base">Add New Custom Field</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
              <div className="space-y-2">
                <Label>Field Name</Label>
                <Input 
                  placeholder="Enter field name"
                  value={newField.name || ""}
                  onChange={(e) => setNewField({...newField, name: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <Label>Module</Label>
                <Select value={newField.module} onValueChange={(v) => setNewField({...newField, module: v})}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Leads">Leads</SelectItem>
                    <SelectItem value="Tasks">Tasks</SelectItem>
                    <SelectItem value="Financial Planning">Financial Planning</SelectItem>
                    <SelectItem value="Follow-ups">Follow-ups</SelectItem>
                    <SelectItem value="Customers">Customers</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Field Type</Label>
                <Select value={newField.type} onValueChange={(v) => setNewField({...newField, type: v})}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="text">Text</SelectItem>
                    <SelectItem value="number">Number</SelectItem>
                    <SelectItem value="dropdown">Dropdown</SelectItem>
                    <SelectItem value="date">Date</SelectItem>
                    <SelectItem value="checkbox">Checkbox</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              {newField.type === "dropdown" && (
                <div className="space-y-2 sm:col-span-2 lg:col-span-3">
                  <Label className="text-sm">Options (comma-separated)</Label>
                  <Input 
                    placeholder="Option1,Option2,Option3"
                    value={newField.options || ""}
                    onChange={(e) => setNewField({...newField, options: e.target.value})}
                  />
                </div>
              )}
            </div>
            <div className="flex flex-col sm:flex-row gap-2 mt-4">
              <Button onClick={handleAdd} className="bg-gradient-primary hover:opacity-90 w-full sm:w-auto">
                <Save className="h-4 w-4 mr-2" />
                Save Field
              </Button>
              <Button onClick={() => setIsAdding(false)} variant="outline" className="w-full sm:w-auto">
                <X className="h-4 w-4 mr-2" />
                Cancel
              </Button>
            </div>
          </div>
        )}

        {/* Mobile Card View */}
        <div className="block md:hidden space-y-3">
          {fields.map((field) => (
            <Card key={field.id} className="p-4">
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-sm">{field.name}</h3>
                    <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20 mt-1">
                      {field.module}
                    </Badge>
                  </div>
                  <div className="flex gap-1">
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="icon"
                      className="h-8 w-8 text-destructive hover:text-destructive"
                      onClick={() => handleDelete(field.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <Badge variant="secondary">{field.type}</Badge>
                  {field.required ? (
                    <Badge variant="destructive" className="bg-accent/20 text-accent border-accent/40">Required</Badge>
                  ) : (
                    <Badge variant="outline">Optional</Badge>
                  )}
                </div>
                {field.options && (
                  <p className="text-xs text-muted-foreground truncate">
                    Options: {field.options}
                  </p>
                )}
              </div>
            </Card>
          ))}
        </div>

        {/* Desktop Table View */}
        <div className="hidden md:block overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Field Name</TableHead>
                <TableHead>Module</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Required</TableHead>
                <TableHead>Options</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {fields.map((field) => (
                <TableRow key={field.id}>
                  <TableCell className="font-medium">{field.name}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                      {field.module}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary">{field.type}</Badge>
                  </TableCell>
                  <TableCell>
                    {field.required ? (
                      <Badge variant="destructive" className="bg-accent/20 text-accent border-accent/40">Required</Badge>
                    ) : (
                      <Badge variant="outline">Optional</Badge>
                    )}
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground max-w-xs truncate">
                    {field.options || "-"}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="ghost" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => handleDelete(field.id)}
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
