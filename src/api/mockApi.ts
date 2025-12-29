// Centralized API methods for loading mock data
// This can be easily replaced with real API calls later

import {
  mockCustomers,
  mockActivities,
  mockLeads,
  mockTasks,
  mockFollowUps,
  mockNotifications,
  mockMessages,
  mockWorkflowApprovals,
  mockDashboardStats,
  mockPreviousHistory,
  Customer,
  Activity,
  Lead,
  Task,
  FollowUp,
  Notification,
  Message,
  WorkflowApproval,
  DashboardStats,
} from "@/data/mockData";

// Simulate API delay
const simulateDelay = (ms: number = 300) => new Promise((resolve) => setTimeout(resolve, ms));

// Customer API
export const customerApi = {
  getAll: async (): Promise<Customer[]> => {
    await simulateDelay();
    return [...mockCustomers];
  },

  getById: async (id: string): Promise<Customer | undefined> => {
    await simulateDelay();
    return mockCustomers.find((c) => c.id === id);
  },

  getByMobile: async (mobile: string): Promise<Customer | undefined> => {
    await simulateDelay();
    return mockCustomers.find((c) => c.mobile === mobile);
  },

  search: async (query: string): Promise<Customer[]> => {
    await simulateDelay();
    const lowerQuery = query.toLowerCase();
    return mockCustomers.filter(
      (c) =>
        c.name.toLowerCase().includes(lowerQuery) ||
        c.mobile.includes(query) ||
        c.email.toLowerCase().includes(lowerQuery)
    );
  },
};

// Activity API
export const activityApi = {
  getAll: async (): Promise<Activity[]> => {
    await simulateDelay();
    return [...mockActivities];
  },

  getTodayActivities: async (): Promise<Activity[]> => {
    await simulateDelay();
    const today = new Date().toISOString().split("T")[0];
    return mockActivities.filter((a) => a.date === today);
  },

  getByCustomerId: async (customerId: string): Promise<Activity[]> => {
    await simulateDelay();
    return mockActivities.filter((a) => a.customerId === customerId);
  },

  getPreviousHistory: async (mobile: string): Promise<Activity[]> => {
    await simulateDelay();
    return mockPreviousHistory[mobile] || [];
  },
};

// Lead API
export const leadApi = {
  getAll: async (): Promise<Lead[]> => {
    await simulateDelay();
    return [...mockLeads];
  },

  getById: async (id: string): Promise<Lead | undefined> => {
    await simulateDelay();
    return mockLeads.find((l) => l.id === id);
  },

  getByStatus: async (status: string): Promise<Lead[]> => {
    await simulateDelay();
    return mockLeads.filter((l) => l.status === status);
  },
};

// Task API
export const taskApi = {
  getAll: async (): Promise<Task[]> => {
    await simulateDelay();
    return [...mockTasks];
  },

  getById: async (id: string): Promise<Task | undefined> => {
    await simulateDelay();
    return mockTasks.find((t) => t.id === id);
  },

  getByStatus: async (status: string): Promise<Task[]> => {
    await simulateDelay();
    return mockTasks.filter((t) => t.status === status);
  },

  getPending: async (): Promise<Task[]> => {
    await simulateDelay();
    return mockTasks.filter((t) => t.status !== "completed");
  },
};

// Follow-up API
export const followUpApi = {
  getAll: async (): Promise<FollowUp[]> => {
    await simulateDelay();
    return [...mockFollowUps];
  },

  getByCustomerId: async (customerId: string): Promise<FollowUp[]> => {
    await simulateDelay();
    return mockFollowUps.filter((f) => f.customerId === customerId);
  },

  getUpcoming: async (): Promise<FollowUp[]> => {
    await simulateDelay();
    const today = new Date().toISOString().split("T")[0];
    return mockFollowUps.filter((f) => f.scheduledDate >= today);
  },
};

// Notification API
export const notificationApi = {
  getAll: async (): Promise<Notification[]> => {
    await simulateDelay();
    return [...mockNotifications];
  },

  getUnread: async (): Promise<Notification[]> => {
    await simulateDelay();
    return mockNotifications.filter((n) => !n.read);
  },

  getUnreadCount: async (): Promise<number> => {
    await simulateDelay();
    return mockNotifications.filter((n) => !n.read).length;
  },
};

// Message API
export const messageApi = {
  getAll: async (): Promise<Message[]> => {
    await simulateDelay();
    return [...mockMessages];
  },

  getById: async (id: string): Promise<Message | undefined> => {
    await simulateDelay();
    return mockMessages.find((m) => m.id === id);
  },

  getUnread: async (): Promise<Message[]> => {
    await simulateDelay();
    return mockMessages.filter((m) => !m.read);
  },
};

// Workflow Approval API
export const workflowApi = {
  getAll: async (): Promise<WorkflowApproval[]> => {
    await simulateDelay();
    return [...mockWorkflowApprovals];
  },

  getPending: async (): Promise<WorkflowApproval[]> => {
    await simulateDelay();
    return mockWorkflowApprovals.filter((w) => w.status === "pending");
  },
};

// Dashboard API
export const dashboardApi = {
  getStats: async (): Promise<DashboardStats> => {
    await simulateDelay();
    return { ...mockDashboardStats };
  },

  getRecentActivities: async (limit: number = 5): Promise<Activity[]> => {
    await simulateDelay();
    return mockActivities.slice(0, limit);
  },

  getRecentLeads: async (limit: number = 5): Promise<Lead[]> => {
    await simulateDelay();
    return mockLeads.slice(0, limit);
  },
};

// Export all APIs as a single object for convenience
export const api = {
  customers: customerApi,
  activities: activityApi,
  leads: leadApi,
  tasks: taskApi,
  followUps: followUpApi,
  notifications: notificationApi,
  messages: messageApi,
  workflows: workflowApi,
  dashboard: dashboardApi,
};

export default api;
