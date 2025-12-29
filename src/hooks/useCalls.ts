import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '@/store/store';
import {
  fetchCallsData,
  updateCallActivity,
  submitCallForm,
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
  CallFormData
} from '@/store/callsSlice';

export const useCalls = () => {
  const dispatch = useDispatch<AppDispatch>();
  const calls = useSelector((state: RootState) => state.calls);

  return {
    // State
    ...calls,
    
    // Actions
    fetchCallsData: () => dispatch(fetchCallsData()),
    updateCallActivity: (activity: any) => dispatch(updateCallActivity(activity)),
    submitCallForm: (formData: any) => dispatch(submitCallForm(formData)),
    setSearchMobile: (mobile: string) => dispatch(setSearchMobile(mobile)),
    setSelectedCustomer: (customer: any) => dispatch(setSelectedCustomer(customer)),
    toggleActivitiesOpen: () => dispatch(toggleActivitiesOpen()),
    setFormField: (field: keyof CallFormData, value: any) =>dispatch(setFormField({ field, value })),
    setFormData: (formData: any) => dispatch(setFormData(formData)),
    clearForm: () => dispatch(clearForm()),
    closeForm: () => dispatch(closeForm()),
    addTodayActivity: (activity: any) => dispatch(addTodayActivity(activity)),
    removeTodayActivity: (id: number) => dispatch(removeTodayActivity(id)),
    addCallHistory: (history: any) => dispatch(addCallHistory(history)),
    setActivities: (activities: any[]) => dispatch(setActivities(activities)),
    setHistory: (history: any[]) => dispatch(setHistory(history)),
  };
};