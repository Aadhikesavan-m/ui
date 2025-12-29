import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Search, Upload, RefreshCw, Phone, Paperclip, X, User, ChevronDown, ChevronUp } from "lucide-react";
import { toast } from "sonner";
import { useCalls } from "@/hooks/useCalls";
import { Skeleton } from "@/components/ui/skeleton";

export default function Calls() {
  const [currentTime, setCurrentTime] = useState(new Date());
  
  // Use Redux state and actions
  const {
    todayActivities,
    previousHistory,
    selectedCustomer,
    searchMobile,
    formData,
    isActivitiesOpen,
    loading,
    error,
    setSearchMobile,
    setSelectedCustomer,
    toggleActivitiesOpen,
    setFormField,
    clearForm,
    closeForm,
    submitCallForm,
    fetchCallsData,
  } = useCalls();

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Fetch data on mount
  useEffect(() => {
    if (todayActivities.length === 0) {
      fetchCallsData();
    }
  }, [fetchCallsData, todayActivities.length]);

  const handleSearch = () => {
    if (!searchMobile.trim()) {
      toast.error("Please enter a mobile number");
      return;
    }
    const found = todayActivities.find(a => a.mobNo.includes(searchMobile));
    if (found) {
      setSelectedCustomer(found);
      toast.success(`Customer found: ${found.name}`);
    } else {
      toast.error("Customer not found");
    }
  };

  const handleRowClick = (activity: any) => {
    setSelectedCustomer(activity);
  };

  const handleSubmitForm = () => {
    if (!selectedCustomer) {
      toast.error("No customer selected");
      return;
    }

    // Validate required fields
    if (!formData.mode || !formData.product || !formData.purpose) {
      toast.error("Please fill in all required fields");
      return;
    }

    submitCallForm(formData)
      .then(() => {
        toast.success("Call activity updated successfully!");
      })
      .catch(() => {
        toast.error("Failed to update call activity");
      });
  };

  const handleCloseForm = () => {
    closeForm();
  };

  // Loading state
  if (loading && todayActivities.length === 0) {
    return <CallsSkeleton />;
  }

  if (error) {
    return (
      <div className="p-6">
        <div className="bg-destructive/10 border border-destructive text-destructive p-4 rounded-lg">
          Error: {error}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4 animate-fade-in min-h-full">
      {/* Header with NOA, NOF and Time */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-sidebar text-sidebar-foreground p-4 rounded-xl shadow-lg">
        <h1 className="text-2xl font-bold tracking-tight">Daily Activities</h1>
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2 bg-sidebar-accent px-4 py-2 rounded-lg">
            <span className="font-medium text-sm">NOA:</span>
            <span className="text-accent font-bold text-xl">{todayActivities.length}</span>
          </div>
          <div className="flex items-center gap-2 bg-sidebar-accent px-4 py-2 rounded-lg">
            <span className="font-medium text-sm">NOF:</span>
            <span className="text-accent font-bold text-xl">{previousHistory.length}</span>
          </div>
          <div className="font-mono text-lg bg-sidebar-accent px-4 py-2 rounded-lg">
            {currentTime.toLocaleTimeString("en-US", {
              hour: "2-digit",
              minute: "2-digit",
              second: "2-digit",
              hour12: true,
            })}
          </div>
        </div>
      </div>

      {/* Today's Activities Table - Collapsible */}
      <Card className="overflow-hidden border-0 shadow-elegant">
        <Collapsible open={isActivitiesOpen} onOpenChange={toggleActivitiesOpen}>
          <CollapsibleTrigger asChild>
            <div className="bg-sidebar px-4 py-3 flex items-center justify-between cursor-pointer hover:bg-sidebar-accent transition-colors">
              <h3 className="text-sidebar-foreground font-semibold">Today's Activities</h3>
              {isActivitiesOpen ? (
                <ChevronUp className="h-5 w-5 text-sidebar-foreground" />
              ) : (
                <ChevronDown className="h-5 w-5 text-sidebar-foreground" />
              )}
            </div>
          </CollapsibleTrigger>
          <CollapsibleContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-sidebar/10 hover:bg-sidebar/10">
                    <TableHead className="font-bold text-foreground">Name</TableHead>
                    <TableHead className="font-bold text-foreground">Mobile No</TableHead>
                    <TableHead className="font-bold text-foreground">Time</TableHead>
                    <TableHead className="font-bold text-foreground">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {todayActivities.map((activity) => (
                    <TableRow 
                      key={activity.id} 
                      className={`hover:bg-muted/50 transition-colors cursor-pointer ${
                        selectedCustomer?.id === activity.id ? 'bg-sidebar/10' : ''
                      }`}
                      onClick={() => handleRowClick(activity)}
                    >
                      <TableCell className="font-medium">{activity.name}</TableCell>
                      <TableCell className="text-muted-foreground">{activity.mobNo}</TableCell>
                      <TableCell className="text-muted-foreground">{activity.time}</TableCell>
                      <TableCell>
                        <span className="px-2 py-1 bg-secondary/20 text-secondary rounded-full text-xs font-medium">
                          {activity.action}
                        </span>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CollapsibleContent>
        </Collapsible>
      </Card>

      {/* Search Bar - After Today's Activities */}
      <Card className="p-4 border-0 shadow-elegant">
        <div className="flex gap-2 max-w-md">
          <Input
            placeholder="Enter Mobile No to search customer..."
            value={searchMobile}
            onChange={(e) => setSearchMobile(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            className="flex-1"
          />
          <Button size="icon" className="shrink-0 bg-sidebar hover:bg-sidebar-accent" onClick={handleSearch}>
            <Search className="h-4 w-4" />
          </Button>
          <Button size="icon" className="shrink-0 bg-gradient-accent hover:opacity-90">
            <Phone className="h-4 w-4" />
          </Button>
        </div>
      </Card>

      {/* Customer Info Form - Shows after search/click */}
      {selectedCustomer && (
        <Card className="p-6 border-0 shadow-elegant bg-gradient-to-br from-card to-muted/20 animate-fade-in">
          {/* Customer Header */}
          <div className="flex items-center justify-between mb-6 pb-4 border-b">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-sidebar/20 flex items-center justify-center">
                <User className="h-6 w-6 text-sidebar" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground">{selectedCustomer.name}</h3>
                <p className="text-sm text-muted-foreground">{selectedCustomer.mobNo}</p>
              </div>
            </div>
            <Button variant="ghost" size="icon" onClick={handleCloseForm}>
              <X className="h-5 w-5" />
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Column 1 - Customer Info */}
            <div className="space-y-4">
              <h4 className="font-semibold text-sidebar border-b border-sidebar/20 pb-2">Customer Info</h4>
              
              <div>
                <Label className="text-xs font-medium text-muted-foreground">Mode</Label>
                <Select value={formData.mode} onValueChange={(value) => setFormField('mode', value)}>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="-- Select Mode --" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="call">Call</SelectItem>
                    <SelectItem value="visit">Visit</SelectItem>
                    <SelectItem value="online">Online</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-xs font-medium text-muted-foreground">Product</Label>
                <Select value={formData.product} onValueChange={(value) => setFormField('product', value)}>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="-- Select Product --" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="insurance">Insurance</SelectItem>
                    <SelectItem value="mutual-fund">Mutual Fund</SelectItem>
                    <SelectItem value="fixed-deposit">Fixed Deposit</SelectItem>
                    <SelectItem value="loan">Loan</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-xs font-medium text-muted-foreground">Purpose</Label>
                <Select value={formData.purpose} onValueChange={(value) => setFormField('purpose', value)}>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="-- Select --" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="new-lead">New Lead</SelectItem>
                    <SelectItem value="follow-up">Follow-up</SelectItem>
                    <SelectItem value="meeting">Meeting</SelectItem>
                    <SelectItem value="closure">Closure</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Column 2 - Meeting Details */}
            <div className="space-y-4">
              <h4 className="font-semibold text-sidebar border-b border-sidebar/20 pb-2">Meeting Details</h4>
              
              <div>
                <Label className="text-xs font-medium text-muted-foreground">Meeting Date</Label>
                <Input
                  type="datetime-local"
                  value={formData.meetingDate}
                  onChange={(e) => setFormField('meetingDate', e.target.value)}
                  className="mt-1"
                />
              </div>

              <div>
                <Label className="text-xs font-medium text-muted-foreground">Remark (Meeting Notes)</Label>
                <Textarea
                  placeholder="Enter meeting notes..."
                  value={formData.remark}
                  onChange={(e) => setFormField('remark', e.target.value)}
                  className="mt-1 min-h-[120px] resize-none"
                />
              </div>
            </div>

            {/* Column 3 - Action Details */}
            <div className="space-y-4">
              <h4 className="font-semibold text-sidebar border-b border-sidebar/20 pb-2">Action Details</h4>
              
              <div>
                <Label className="text-xs font-medium text-muted-foreground">Future Action</Label>
                <Select value={formData.futureAction} onValueChange={(value) => setFormField('futureAction', value)}>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="-- Select --" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="call-back">Call Back</SelectItem>
                    <SelectItem value="schedule-meeting">Schedule Meeting</SelectItem>
                    <SelectItem value="send-proposal">Send Proposal</SelectItem>
                    <SelectItem value="follow-up">Follow-up</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-xs font-medium text-muted-foreground">Notes (Action Notes)</Label>
                <Textarea
                  placeholder="Enter action notes..."
                  value={formData.actionNotes}
                  onChange={(e) => setFormField('actionNotes', e.target.value)}
                  className="mt-1 min-h-[80px] resize-none"
                />
              </div>

              <div>
                <Label className="text-xs font-medium text-muted-foreground">Time</Label>
                <Input
                  type="datetime-local"
                  value={formData.actionTime}
                  onChange={(e) => setFormField('actionTime', e.target.value)}
                  className="mt-1"
                />
              </div>
            </div>

            {/* Column 4 - Assignment & Actions */}
            <div className="space-y-4">
              <h4 className="font-semibold text-sidebar border-b border-sidebar/20 pb-2">Assignment</h4>
              
              <div>
                <Label className="text-xs font-medium text-muted-foreground">Assigned to</Label>
                <Select value={formData.assignedTo} onValueChange={(value) => setFormField('assignedTo', value)}>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="-- Select User --" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="admin">Admin</SelectItem>
                    <SelectItem value="manager">Manager</SelectItem>
                    <SelectItem value="sales-rep">Sales Rep</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-xs font-medium text-muted-foreground">Attachments</Label>
                <Button variant="outline" className="mt-1 w-full justify-start gap-2 text-muted-foreground">
                  <Paperclip className="h-4 w-4" />
                  Choose files
                </Button>
              </div>

              <div>
                <Label className="text-xs font-medium text-muted-foreground">Send DCS</Label>
                <Select value={formData.sendDcs} onValueChange={(value) => setFormField('sendDcs', value)}>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="-- Select --" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="yes">Yes</SelectItem>
                    <SelectItem value="no">No</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex gap-3 pt-4">
                <Button variant="outline" onClick={clearForm} className="flex-1 gap-2">
                  <RefreshCw className="h-4 w-4" />
                  Clear
                </Button>
                <Button 
                  className="flex-1 gap-2 bg-gradient-accent hover:opacity-90"
                  onClick={handleSubmitForm}
                >
                  <Upload className="h-4 w-4" />
                  Update
                </Button>
              </div>
            </div>
          </div>
        </Card>
      )}

      {/* Previous History Table - Shows after customer info */}
      {selectedCustomer && (
        <Card className="overflow-hidden border-0 shadow-elegant animate-fade-in">
          <div className="bg-accent px-4 py-3">
            <h3 className="text-accent-foreground font-semibold">Previous History - {selectedCustomer.name}</h3>
          </div>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-accent/10 hover:bg-accent/10">
                  <TableHead className="font-bold text-accent text-xs">User</TableHead>
                  <TableHead className="font-bold text-accent text-xs">Created</TableHead>
                  <TableHead className="font-bold text-accent text-xs">Meeting</TableHead>
                  <TableHead className="font-bold text-accent text-xs">Product</TableHead>
                  <TableHead className="font-bold text-accent text-xs">Purpose</TableHead>
                  <TableHead className="font-bold text-accent text-xs">Remark</TableHead>
                  <TableHead className="font-bold text-accent text-xs">Schedule</TableHead>
                  <TableHead className="font-bold text-accent text-xs">📎</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {previousHistory.length > 0 ? (
                  previousHistory.map((history) => (
                    <TableRow key={history.id} className="hover:bg-muted/50 transition-colors">
                      <TableCell className="text-xs font-medium">{history.user}</TableCell>
                      <TableCell className="text-xs text-muted-foreground">{history.createdDate}</TableCell>
                      <TableCell className="text-xs text-muted-foreground">{history.meetingDate}</TableCell>
                      <TableCell className="text-xs">
                        <span className="px-2 py-1 bg-primary/20 text-primary rounded-full text-xs">
                          {history.product}
                        </span>
                      </TableCell>
                      <TableCell className="text-xs text-muted-foreground">{history.purpose}</TableCell>
                      <TableCell className="text-xs text-muted-foreground">{history.remark}</TableCell>
                      <TableCell className="text-xs text-muted-foreground">{history.scheduleDate}</TableCell>
                      <TableCell className="text-xs">-</TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={8} className="text-center text-muted-foreground py-8">
                      No previous history available
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </Card>
      )}
    </div>
  );
}

function CallsSkeleton() {
  return (
    <div className="space-y-4">
      {/* Header Skeleton */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-muted p-4 rounded-xl">
        <Skeleton className="h-8 w-48" />
        <div className="flex items-center gap-8">
          <Skeleton className="h-10 w-20" />
          <Skeleton className="h-10 w-20" />
          <Skeleton className="h-10 w-32" />
        </div>
      </div>

      {/* Activities Table Skeleton */}
      <Skeleton className="h-64 rounded-lg" />
      
      {/* Search Bar Skeleton */}
      <Skeleton className="h-16 rounded-lg" />
      
      {/* Form Skeleton */}
      <Skeleton className="h-96 rounded-lg" />
      
      {/* History Table Skeleton */}
      <Skeleton className="h-64 rounded-lg" />
    </div>
  );
}