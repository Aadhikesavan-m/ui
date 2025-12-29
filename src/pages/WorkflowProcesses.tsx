import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { PlayCircle, PauseCircle, CheckCircle2, AlertCircle, ArrowRight } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface ProcessStep {
  id: string;
  name: string;
  status: 'completed' | 'in-progress' | 'pending' | 'failed';
  completedAt?: string;
}

interface WorkflowProcess {
  id: string;
  name: string;
  type: string;
  status: 'active' | 'paused' | 'completed' | 'failed';
  progress: number;
  startDate: string;
  assignedTo: string;
  steps: ProcessStep[];
}

const WorkflowProcesses = () => {
  const { toast } = useToast();
  const [processes, setProcesses] = useState<WorkflowProcess[]>([
    {
      id: '1',
      name: 'Client Onboarding - John Doe',
      type: 'Onboarding',
      status: 'active',
      progress: 60,
      startDate: '2024-01-15',
      assignedTo: 'Sarah Williams',
      steps: [
        { id: '1', name: 'Document Collection', status: 'completed', completedAt: '2024-01-15' },
        { id: '2', name: 'Risk Assessment', status: 'completed', completedAt: '2024-01-16' },
        { id: '3', name: 'Financial Analysis', status: 'in-progress' },
        { id: '4', name: 'Plan Generation', status: 'pending' },
        { id: '5', name: 'Client Approval', status: 'pending' },
      ],
    },
    {
      id: '2',
      name: 'Investment Review - ABC Corp',
      type: 'Review',
      status: 'active',
      progress: 40,
      startDate: '2024-01-14',
      assignedTo: 'Mike Johnson',
      steps: [
        { id: '1', name: 'Portfolio Analysis', status: 'completed', completedAt: '2024-01-14' },
        { id: '2', name: 'Market Research', status: 'in-progress' },
        { id: '3', name: 'Risk Evaluation', status: 'pending' },
        { id: '4', name: 'Recommendation', status: 'pending' },
        { id: '5', name: 'Implementation', status: 'pending' },
      ],
    },
    {
      id: '3',
      name: 'Retirement Planning - Jane Smith',
      type: 'Planning',
      status: 'completed',
      progress: 100,
      startDate: '2024-01-10',
      assignedTo: 'John Doe',
      steps: [
        { id: '1', name: 'Initial Consultation', status: 'completed', completedAt: '2024-01-10' },
        { id: '2', name: 'Data Collection', status: 'completed', completedAt: '2024-01-11' },
        { id: '3', name: 'Analysis', status: 'completed', completedAt: '2024-01-12' },
        { id: '4', name: 'Plan Creation', status: 'completed', completedAt: '2024-01-13' },
        { id: '5', name: 'Delivery', status: 'completed', completedAt: '2024-01-14' },
      ],
    },
  ]);

  const handlePauseResume = (id: string) => {
    setProcesses(prev =>
      prev.map(process =>
        process.id === id
          ? { ...process, status: process.status === 'active' ? 'paused' as const : 'active' as const }
          : process
      )
    );
    toast({
      title: 'Process Updated',
      description: 'Workflow process status has been changed.',
    });
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200"><PlayCircle className="h-3 w-3 mr-1" />Active</Badge>;
      case 'paused':
        return <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-200"><PauseCircle className="h-3 w-3 mr-1" />Paused</Badge>;
      case 'completed':
        return <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200"><CheckCircle2 className="h-3 w-3 mr-1" />Completed</Badge>;
      case 'failed':
        return <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200"><AlertCircle className="h-3 w-3 mr-1" />Failed</Badge>;
      default:
        return null;
    }
  };

  const getStepIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle2 className="h-5 w-5 text-green-600" />;
      case 'in-progress':
        return <PlayCircle className="h-5 w-5 text-blue-600" />;
      case 'failed':
        return <AlertCircle className="h-5 w-5 text-red-600" />;
      default:
        return <div className="h-5 w-5 rounded-full border-2 border-muted" />;
    }
  };

  const activeProcesses = processes.filter(p => p.status === 'active');
  const completedProcesses = processes.filter(p => p.status === 'completed');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Workflow Processes</h1>
        <p className="text-muted-foreground mt-2">
          Monitor and manage ongoing workflow processes
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Active Processes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeProcesses.length}</div>
            <p className="text-xs text-muted-foreground">Currently running</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Completed</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{completedProcesses.length}</div>
            <p className="text-xs text-muted-foreground">Successfully finished</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Avg. Completion Time</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4.2 days</div>
            <p className="text-xs text-muted-foreground">Across all processes</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="active" className="space-y-4">
        <TabsList className="w-full grid grid-cols-3">
          <TabsTrigger value="active" className="text-xs sm:text-sm">Active</TabsTrigger>
          <TabsTrigger value="completed" className="text-xs sm:text-sm">Completed</TabsTrigger>
          <TabsTrigger value="all" className="text-xs sm:text-sm">All</TabsTrigger>
        </TabsList>

        <TabsContent value="active" className="space-y-4">
          {processes.filter(p => p.status === 'active' || p.status === 'paused').map((process) => (
            <Card key={process.id}>
              <CardHeader>
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div className="space-y-1 flex-1 min-w-0">
                    <CardTitle className="text-base sm:text-lg">{process.name}</CardTitle>
                    <CardDescription className="text-xs sm:text-sm">
                      Assigned to {process.assignedTo} • Started {process.startDate}
                    </CardDescription>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    {getStatusBadge(process.status)}
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handlePauseResume(process.id)}
                      className="min-w-[80px]"
                    >
                      {process.status === 'active' ? <PauseCircle className="h-4 w-4 mr-1" /> : <PlayCircle className="h-4 w-4 mr-1" />}
                      <span className="hidden sm:inline">{process.status === 'active' ? 'Pause' : 'Resume'}</span>
                    </Button>
                  </div>
                </div>
                <div className="pt-4">
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-muted-foreground">Progress</span>
                    <span className="font-medium">{process.progress}%</span>
                  </div>
                  <Progress value={process.progress} className="h-2" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {process.steps.map((step, index) => (
                    <div key={step.id} className="flex items-center gap-3">
                      <div className="flex-shrink-0">{getStepIcon(step.status)}</div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm sm:text-base">{step.name}</p>
                        {step.completedAt && (
                          <p className="text-xs text-muted-foreground">Completed on {step.completedAt}</p>
                        )}
                      </div>
                      {index < process.steps.length - 1 && (
                        <ArrowRight className="h-4 w-4 text-muted-foreground flex-shrink-0 hidden sm:block" />
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="completed" className="space-y-4">
          {processes.filter(p => p.status === 'completed').map((process) => (
            <Card key={process.id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <CardTitle>{process.name}</CardTitle>
                    <CardDescription>
                      Assigned to {process.assignedTo} • Started {process.startDate}
                    </CardDescription>
                  </div>
                  {getStatusBadge(process.status)}
                </div>
              </CardHeader>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="all" className="space-y-4">
          {processes.map((process) => (
            <Card key={process.id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <CardTitle>{process.name}</CardTitle>
                    <CardDescription>
                      Assigned to {process.assignedTo} • Started {process.startDate}
                    </CardDescription>
                  </div>
                  {getStatusBadge(process.status)}
                </div>
              </CardHeader>
            </Card>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default WorkflowProcesses;
