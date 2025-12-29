// store/dashboardSlice.ts
import { createSlice } from '@reduxjs/toolkit';

interface DashboardState {
  revenueData: { month: string; revenue: number; leads: number }[];
  followUpData: { name: string; value: number; color: string }[];
  taskData: { day: string; tasks: number }[];
  stats: {
    totalLeads: number;
    revenue: number;
    tasksCompleted: number;
    pendingFollowUps: number;
  };
  // Add change values
  changeValues: {
    leadsChange: string;
    revenueChange: string;
    tasksChange: string;
    followUpsChange: string;
  };
}

const initialState: DashboardState = {
  revenueData: [
    { month: "Jan", revenue: 45000, leads: 120 },
    { month: "Feb", revenue: 52000, leads: 145 },
    { month: "Mar", revenue: 48000, leads: 130 },
    { month: "Apr", revenue: 61000, leads: 168 },
    { month: "May", revenue: 55000, leads: 152 },
    { month: "Jun", revenue: 67000, leads: 185 },
  ],
  followUpData: [
    { name: "Pending", value: 45, color: "hsl(25 95% 55%)" },
    { name: "Completed", value: 78, color: "hsl(155 75% 45%)" },
    { name: "Overdue", value: 12, color: "hsl(0 75% 55%)" },
  ],
  taskData: [
    { day: "Mon", tasks: 12 },
    { day: "Tue", tasks: 19 },
    { day: "Wed", tasks: 15 },
    { day: "Thu", tasks: 25 },
    { day: "Fri", tasks: 22 },
    { day: "Sat", tasks: 8 },
    { day: "Sun", tasks: 5 },
  ],
  stats: {
    totalLeads: 1247,
    revenue: 67890,
    tasksCompleted: 234,
    pendingFollowUps: 45,
  },
  // Initialize change values
  changeValues: {
    leadsChange: "+12.5% from last month",
    revenueChange: "+8.2% from last month",
    tasksChange: "+23.1% from last month",
    followUpsChange: "-5.4% from last month",
  },
};

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {
    updateRevenueData: (state, action) => {
      state.revenueData = action.payload;
    },
    updateStats: (state, action) => {
      state.stats = action.payload;
    },
    updateChangeValues: (state, action) => {
      state.changeValues = { ...state.changeValues, ...action.payload };
    },
  },
});

export const { updateRevenueData, updateStats, updateChangeValues } = dashboardSlice.actions;
export default dashboardSlice.reducer;