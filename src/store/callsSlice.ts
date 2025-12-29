import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';

export interface Activity {
  id: number;
  name: string;
  mobNo: string;
  time: string;
  action: string;
}

export interface CallHistory {
  id: number;
  user: string;
  createdDate: string;
  meetingDate: string;
  product: string;
  purpose: string;
  remark: string;
  scheduleDate: string;
  attachments?: string[];
}

export interface CallFormData {
  mode: string;
  product: string;
  purpose: string;
  meetingDate: string;
  remark: string;
  futureAction: string;
  actionNotes: string;
  actionTime: string;
  assignedTo: string;
  sendDcs: string;
  attachments?: File[];
}

export interface CallsState {
  todayActivities: Activity[];
  previousHistory: CallHistory[];
  selectedCustomer: Activity | null;
  searchMobile: string;
  formData: CallFormData;
  isActivitiesOpen: boolean;
  loading: boolean;
  error: string | null;
}

const initialFormData: CallFormData = {
  mode: '',
  product: '',
  purpose: '',
  meetingDate: '',
  remark: '',
  futureAction: '',
  actionNotes: '',
  actionTime: '',
  assignedTo: '',
  sendDcs: '',
  attachments: [],
};

const initialState: CallsState = {
  todayActivities: [],
  previousHistory: [],
  selectedCustomer: null,
  searchMobile: '',
  formData: initialFormData,
  isActivitiesOpen: true,
  loading: false,
  error: null,
};

// Async thunks
export const fetchCallsData = createAsyncThunk(
  'calls/fetchData',
  async (_, { rejectWithValue }) => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 300));
      
      const mockData = {
        todayActivities: [
          { id: 1, name: "Kumaran", mobNo: "9876543210", time: "10:30 AM", action: "Call" },
          { id: 2, name: "hari", mobNo: "9876543211", time: "11:00 AM", action: "Meeting" },
          { id: 3, name: "Rajesh", mobNo: "9876543212", time: "02:15 PM", action: "Follow-up" },
          { id: 4, name: "Priya", mobNo: "9876543213", time: "03:45 PM", action: "Call" },
          { id: 5, name: "Suresh", mobNo: "9876543214", time: "04:30 PM", action: "Meeting" },
        ],
        previousHistory: [
          { id: 1, user: "Admin", createdDate: "2024-01-15", meetingDate: "2024-01-20", product: "Insurance", purpose: "New Lead", remark: "Interested", scheduleDate: "2024-01-25" },
          { id: 2, user: "Manager", createdDate: "2024-01-14", meetingDate: "2024-01-18", product: "Mutual Fund", purpose: "Follow-up", remark: "Needs more info", scheduleDate: "2024-01-22" },
          { id: 3, user: "Sales Rep", createdDate: "2024-01-13", meetingDate: "2024-01-17", product: "Fixed Deposit", purpose: "Closure", remark: "Documents pending", scheduleDate: "2024-01-21" },
        ],
      };
      
      return mockData;
    } catch (error) {
      return rejectWithValue('Failed to fetch calls data');
    }
  }
);

export const updateCallActivity = createAsyncThunk(
  'calls/updateActivity',
  async (updatedActivity: Partial<Activity>, { rejectWithValue }) => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 300));
      return updatedActivity;
    } catch (error) {
      return rejectWithValue('Failed to update activity');
    }
  }
);

export const submitCallForm = createAsyncThunk(
  'calls/submitForm',
  async (formData: CallFormData, { rejectWithValue }) => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // In real app, this would return the created/updated history
      return {
        id: Date.now(),
        user: "Current User",
        createdDate: new Date().toISOString().split('T')[0],
        meetingDate: formData.meetingDate.split('T')[0],
        product: formData.product,
        purpose: formData.purpose,
        remark: formData.remark,
        scheduleDate: formData.actionTime.split('T')[0],
      };
    } catch (error) {
      return rejectWithValue('Failed to submit call form');
    }
  }
);

const callsSlice = createSlice({
  name: 'calls',
  initialState,
  reducers: {
    setSearchMobile: (state, action: PayloadAction<string>) => {
      state.searchMobile = action.payload;
    },
    setSelectedCustomer: (state, action: PayloadAction<Activity | null>) => {
      state.selectedCustomer = action.payload;
      if (action.payload) {
        state.searchMobile = action.payload.mobNo;
      }
    },
    toggleActivitiesOpen: (state) => {
      state.isActivitiesOpen = !state.isActivitiesOpen;
    },
    setFormField: (state, action: PayloadAction<{ field: keyof CallFormData; value: any }>) => {
      const { field, value } = action.payload;
      state.formData[field] = value;
    },
    setFormData: (state, action: PayloadAction<CallFormData>) => {
      state.formData = action.payload;
    },
    clearForm: (state) => {
      state.formData = initialFormData;
    },
    closeForm: (state) => {
      state.selectedCustomer = null;
      state.searchMobile = '';
      state.formData = initialFormData;
    },
    addTodayActivity: (state, action: PayloadAction<Activity>) => {
      state.todayActivities.unshift(action.payload);
    },
    removeTodayActivity: (state, action: PayloadAction<number>) => {
      state.todayActivities = state.todayActivities.filter(activity => activity.id !== action.payload);
    },
    addCallHistory: (state, action: PayloadAction<CallHistory>) => {
      state.previousHistory.unshift(action.payload);
    },
    setActivities: (state, action: PayloadAction<Activity[]>) => {
      state.todayActivities = action.payload;
    },
    setHistory: (state, action: PayloadAction<CallHistory[]>) => {
      state.previousHistory = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCallsData.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCallsData.fulfilled, (state, action) => {
        state.loading = false;
        state.todayActivities = action.payload.todayActivities;
        state.previousHistory = action.payload.previousHistory;
      })
      .addCase(fetchCallsData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(submitCallForm.fulfilled, (state, action) => {
        // Add the new history entry
        state.previousHistory.unshift(action.payload);
        
        // Clear form after successful submission
        state.formData = initialFormData;
        
        // Optional: Update the activity status
        if (state.selectedCustomer) {
          const activityIndex = state.todayActivities.findIndex(
            activity => activity.id === state.selectedCustomer?.id
          );
          if (activityIndex !== -1) {
            state.todayActivities[activityIndex].action = 'Completed';
          }
        }
      });
  },
});

export const {
  setSearchMobile,
  setSelectedCustomer,
  toggleActivitiesOpen,
  setFormField,
  setFormData,
  clearForm,
  closeForm,
  addTodayActivity,
  removeTodayActivity,
  addCallHistory,
  setActivities,
  setHistory,
} = callsSlice.actions;

export default callsSlice.reducer;