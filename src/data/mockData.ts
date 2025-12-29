// Centralized mock data for the application

export interface Customer {
  id: string;
  name: string;
  mobile: string;
  email: string;
  address: string;
  occupation: string;
  income: string;
  riskProfile: string;
  investmentGoals: string;
  existingInvestments: string;
}

export interface Activity {
  id: string;
  customerId: string;
  customerName: string;
  mobile: string;
  action: string;
  time: string;
  status: string;
  notes: string;
  date: string;
}

export interface Lead {
  id: string;
  name: string;
  mobile: string;
  email: string;
  source: string;
  status: string;
  assignedTo: string;
  createdAt: string;
  lastContact: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  priority: "high" | "medium" | "low";
  status: "pending" | "in-progress" | "completed";
  dueDate: string;
  assignedTo: string;
  relatedTo?: string;
}

export interface FollowUp {
  id: string;
  customerId: string;
  customerName: string;
  type: string;
  scheduledDate: string;
  status: string;
  notes: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: "info" | "warning" | "success" | "error";
  read: boolean;
  createdAt: string;
}

export interface Message {
  id: string;
  from: string;
  subject: string;
  preview: string;
  content: string;
  read: boolean;
  createdAt: string;
}

export interface WorkflowApproval {
  id: string;
  title: string;
  type: string;
  requestedBy: string;
  requestedAt: string;
  status: "pending" | "approved" | "rejected";
  priority: string;
}

export interface DashboardStats {
  totalLeads: number;
  activeClients: number;
  pendingTasks: number;
  todayMeetings: number;
  monthlyRevenue: number;
  conversionRate: number;
}

// Mock Data
export const mockCustomers: Customer[] = [
  {
    id: "1",
    name: "Rahul Sharma",
    mobile: "9876543210",
    email: "rahul.sharma@email.com",
    address: "123 MG Road, Mumbai",
    occupation: "Software Engineer",
    income: "15-20 LPA",
    riskProfile: "Moderate",
    investmentGoals: "Retirement Planning",
    existingInvestments: "Mutual Funds, FD",
  },
  {
    id: "2",
    name: "Priya Patel",
    mobile: "9876543211",
    email: "priya.patel@email.com",
    address: "456 Jubilee Hills, Hyderabad",
    occupation: "Doctor",
    income: "25-30 LPA",
    riskProfile: "Aggressive",
    investmentGoals: "Wealth Creation",
    existingInvestments: "Stocks, Real Estate",
  },
  {
    id: "3",
    name: "Amit Kumar",
    mobile: "9876543212",
    email: "amit.kumar@email.com",
    address: "789 Koramangala, Bangalore",
    occupation: "Business Owner",
    income: "50+ LPA",
    riskProfile: "Conservative",
    investmentGoals: "Tax Saving",
    existingInvestments: "PPF, ELSS",
  },
];

export const mockActivities: Activity[] = [
  {
    id: "1",
    customerId: "1",
    customerName: "Rahul Sharma",
    mobile: "9876543210",
    action: "Call",
    time: "09:30 AM",
    status: "Completed",
    notes: "Discussed mutual fund options",
    date: new Date().toISOString().split("T")[0],
  },
  {
    id: "2",
    customerId: "2",
    customerName: "Priya Patel",
    mobile: "9876543211",
    action: "Meeting",
    time: "11:00 AM",
    status: "Scheduled",
    notes: "Portfolio review meeting",
    date: new Date().toISOString().split("T")[0],
  },
  {
    id: "3",
    customerId: "3",
    customerName: "Amit Kumar",
    mobile: "9876543212",
    action: "Follow-up",
    time: "02:30 PM",
    status: "Pending",
    notes: "Send insurance proposal",
    date: new Date().toISOString().split("T")[0],
  },
];

export const mockLeads: Lead[] = [
  {
    id: "1",
    name: "Vikram Singh",
    mobile: "9988776655",
    email: "vikram@email.com",
    source: "Website",
    status: "New",
    assignedTo: "Agent 1",
    createdAt: "2024-01-15",
    lastContact: "2024-01-15",
  },
  {
    id: "2",
    name: "Neha Gupta",
    mobile: "9988776656",
    email: "neha@email.com",
    source: "Referral",
    status: "Contacted",
    assignedTo: "Agent 2",
    createdAt: "2024-01-14",
    lastContact: "2024-01-16",
  },
  {
    id: "3",
    name: "Rajesh Verma",
    mobile: "9988776657",
    email: "rajesh@email.com",
    source: "Campaign",
    status: "Qualified",
    assignedTo: "Agent 1",
    createdAt: "2024-01-10",
    lastContact: "2024-01-17",
  },
];

export const mockTasks: Task[] = [
  {
    id: "1",
    title: "Complete KYC for Rahul Sharma",
    description: "Verify and upload all KYC documents",
    priority: "high",
    status: "pending",
    dueDate: "2024-01-20",
    assignedTo: "Self",
    relatedTo: "Rahul Sharma",
  },
  {
    id: "2",
    title: "Prepare investment proposal",
    description: "Create customized investment proposal for Priya Patel",
    priority: "medium",
    status: "in-progress",
    dueDate: "2024-01-22",
    assignedTo: "Self",
    relatedTo: "Priya Patel",
  },
  {
    id: "3",
    title: "Follow up on insurance claim",
    description: "Check status of pending insurance claim",
    priority: "low",
    status: "completed",
    dueDate: "2024-01-18",
    assignedTo: "Self",
    relatedTo: "Amit Kumar",
  },
];

export const mockFollowUps: FollowUp[] = [
  {
    id: "1",
    customerId: "1",
    customerName: "Rahul Sharma",
    type: "Call",
    scheduledDate: "2024-01-20",
    status: "Scheduled",
    notes: "Discuss SIP options",
  },
  {
    id: "2",
    customerId: "2",
    customerName: "Priya Patel",
    type: "Meeting",
    scheduledDate: "2024-01-21",
    status: "Confirmed",
    notes: "Annual review meeting",
  },
];

export const mockNotifications: Notification[] = [
  {
    id: "1",
    title: "New Lead Assigned",
    message: "A new lead 'Vikram Singh' has been assigned to you",
    type: "info",
    read: false,
    createdAt: "2024-01-17T10:30:00",
  },
  {
    id: "2",
    title: "Task Due Today",
    message: "Complete KYC for Rahul Sharma is due today",
    type: "warning",
    read: false,
    createdAt: "2024-01-17T09:00:00",
  },
  {
    id: "3",
    title: "Payment Received",
    message: "Payment of ₹50,000 received from Amit Kumar",
    type: "success",
    read: true,
    createdAt: "2024-01-16T15:45:00",
  },
];

export const mockMessages: Message[] = [
  {
    id: "1",
    from: "Admin",
    subject: "Monthly Target Update",
    preview: "Your monthly targets have been updated...",
    content: "Your monthly targets have been updated. Please review the new goals in the dashboard.",
    read: false,
    createdAt: "2024-01-17T11:00:00",
  },
  {
    id: "2",
    from: "Support",
    subject: "System Maintenance",
    preview: "Scheduled maintenance on 20th Jan...",
    content: "Scheduled maintenance on 20th Jan from 2 AM to 4 AM. Please save your work.",
    read: true,
    createdAt: "2024-01-16T16:30:00",
  },
];

export const mockWorkflowApprovals: WorkflowApproval[] = [
  {
    id: "1",
    title: "Leave Request",
    type: "HR",
    requestedBy: "Self",
    requestedAt: "2024-01-15",
    status: "pending",
    priority: "Medium",
  },
  {
    id: "2",
    title: "Expense Claim - Client Meeting",
    type: "Finance",
    requestedBy: "Self",
    requestedAt: "2024-01-14",
    status: "approved",
    priority: "Low",
  },
];

export const mockDashboardStats: DashboardStats = {
  totalLeads: 156,
  activeClients: 89,
  pendingTasks: 12,
  todayMeetings: 4,
  monthlyRevenue: 4500000,
  conversionRate: 23.5,
};

// Previous history for customers
export const mockPreviousHistory: Record<string, Activity[]> = {
  "9876543210": [
    { id: "h1", customerId: "1", customerName: "Rahul Sharma", mobile: "9876543210", action: "Call", time: "10:00 AM", status: "Completed", notes: "Initial discussion about investment", date: "2024-01-10" },
    { id: "h2", customerId: "1", customerName: "Rahul Sharma", mobile: "9876543210", action: "Meeting", time: "03:00 PM", status: "Completed", notes: "KYC document collection", date: "2024-01-12" },
  ],
  "9876543211": [
    { id: "h3", customerId: "2", customerName: "Priya Patel", mobile: "9876543211", action: "Call", time: "11:30 AM", status: "Completed", notes: "Discussed health insurance", date: "2024-01-08" },
  ],
  "9876543212": [
    { id: "h4", customerId: "3", customerName: "Amit Kumar", mobile: "9876543212", action: "Follow-up", time: "04:00 PM", status: "Completed", notes: "Policy renewal reminder", date: "2024-01-05" },
  ],
};
