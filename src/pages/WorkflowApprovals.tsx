import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { DataTable, Column } from '@/components/DataTable';
import { CheckCircle2, XCircle, Clock, Eye } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface Approval {
  id: string;
  type: string;
  requestedBy: string;
  date: string;
  status: 'pending' | 'approved' | 'rejected';
  description: string;
  amount?: string;
}

const WorkflowApprovals = () => {
  const { toast } = useToast();
  const [approvals, setApprovals] = useState<Approval[]>([
    {
      id: '1',
      type: 'Financial Plan',
      requestedBy: 'John Doe',
      date: '2024-01-15',
      status: 'pending',
      description: 'Retirement Plan for Client ABC',
      amount: '$500,000',
    },
    {
      id: '2',
      type: 'Investment Strategy',
      requestedBy: 'Jane Smith',
      date: '2024-01-14',
      status: 'pending',
      description: 'Mutual Fund Investment Portfolio',
      amount: '$250,000',
    },
    {
      id: '3',
      type: 'Financial Plan',
      requestedBy: 'Mike Johnson',
      date: '2024-01-13',
      status: 'approved',
      description: 'Education Planning for Client XYZ',
      amount: '$150,000',
    },
    {
      id: '4',
      type: 'Loan Application',
      requestedBy: 'Sarah Williams',
      date: '2024-01-12',
      status: 'rejected',
      description: 'Home Loan Request',
      amount: '$750,000',
    },
  ]);

  const handleApprove = (id: string) => {
    setApprovals(prev =>
      prev.map(approval =>
        approval.id === id ? { ...approval, status: 'approved' as const } : approval
      )
    );
    toast({
      title: 'Approval Successful',
      description: 'The request has been approved.',
    });
  };

  const handleReject = (id: string) => {
    setApprovals(prev =>
      prev.map(approval =>
        approval.id === id ? { ...approval, status: 'rejected' as const } : approval
      )
    );
    toast({
      title: 'Request Rejected',
      description: 'The request has been rejected.',
      variant: 'destructive',
    });
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return <Badge variant="outline" className="bg-yellow-500/10 text-yellow-600 border-yellow-200"><Clock className="h-3 w-3 mr-1" />Pending</Badge>;
      case 'approved':
        return <Badge variant="outline" className="bg-green-500/10 text-green-600 border-green-200"><CheckCircle2 className="h-3 w-3 mr-1" />Approved</Badge>;
      case 'rejected':
        return <Badge variant="outline" className="bg-red-500/10 text-red-600 border-red-200"><XCircle className="h-3 w-3 mr-1" />Rejected</Badge>;
      default:
        return null;
    }
  };

  const pendingCount = approvals.filter(a => a.status === 'pending').length;

  const columns: Column<Approval>[] = [
    {
      key: "type",
      header: "Type",
      sortable: true,
      filterable: true,
      filterOptions: ["Financial Plan", "Investment Strategy", "Loan Application"],
      render: (item) => <span className="font-medium">{item.type}</span>,
    },
    {
      key: "description",
      header: "Description",
      sortable: true,
    },
    {
      key: "requestedBy",
      header: "Requested By",
      sortable: true,
    },
    {
      key: "amount",
      header: "Amount",
      sortable: true,
    },
    {
      key: "date",
      header: "Date",
      sortable: true,
    },
    {
      key: "status",
      header: "Status",
      sortable: true,
      filterable: true,
      filterOptions: ["pending", "approved", "rejected"],
      render: (item) => getStatusBadge(item.status),
    },
    {
      key: "actions",
      header: "Actions",
      render: (item) => (
        <div className="flex gap-2">
          <Button variant="ghost" size="sm">
            <Eye className="h-4 w-4" />
          </Button>
          {item.status === 'pending' && (
            <>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleApprove(item.id)}
                className="text-green-600 hover:text-green-700 hover:bg-green-50"
              >
                <CheckCircle2 className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleReject(item.id)}
                className="text-red-600 hover:text-red-700 hover:bg-red-50"
              >
                <XCircle className="h-4 w-4" />
              </Button>
            </>
          )}
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Workflow Approvals</h1>
        <p className="text-muted-foreground">
          Review and approve pending workflow requests
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Pending Approvals</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{pendingCount}</div>
            <p className="text-xs text-muted-foreground">Awaiting your review</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Approved Today</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {approvals.filter(a => a.status === 'approved' && a.date === '2024-01-13').length}
            </div>
            <p className="text-xs text-muted-foreground">Processed requests</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Total Value</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$1.65M</div>
            <p className="text-xs text-muted-foreground">Pending approvals</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Approval Requests</CardTitle>
          <CardDescription>
            All workflow requests requiring your approval
          </CardDescription>
        </CardHeader>
        <CardContent>
          <DataTable
            data={approvals}
            columns={columns}
            searchPlaceholder="Search approvals..."
          />
        </CardContent>
      </Card>
    </div>
  );
};

export default WorkflowApprovals;
