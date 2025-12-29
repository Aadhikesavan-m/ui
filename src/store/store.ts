import { configureStore } from '@reduxjs/toolkit';
import dashboardReducer from './dashboardSlice';
import callsReducer from './callsSlice';

export const store = configureStore({
  reducer: {
    dashboard: dashboardReducer,
    calls: callsReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;