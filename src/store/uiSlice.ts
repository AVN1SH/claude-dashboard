import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

interface UIState {
  sidebarCollapsed: boolean;
  tourActive: boolean;
  tourStep: number;
  tourCompleted: boolean;
  manualFormOpen: boolean;
  reportDetailOpen: boolean;
  notification: { type: 'success' | 'error' | 'info'; message: string } | null;
}

const initialState: UIState = {
  sidebarCollapsed: false,
  tourActive: false,
  tourStep: 0,
  tourCompleted: localStorage.getItem('expenseai_tour_done') === 'true',
  manualFormOpen: false,
  reportDetailOpen: false,
  notification: null,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleSidebar(state) {
      state.sidebarCollapsed = !state.sidebarCollapsed;
    },
    setSidebarCollapsed(state, action: PayloadAction<boolean>) {
      state.sidebarCollapsed = action.payload;
    },
    startTour(state) {
      state.tourActive = true;
      state.tourStep = 0;
    },
    nextTourStep(state) {
      state.tourStep += 1;
    },
    prevTourStep(state) {
      state.tourStep = Math.max(0, state.tourStep - 1);
    },
    endTour(state) {
      state.tourActive = false;
      state.tourCompleted = true;
      localStorage.setItem('expenseai_tour_done', 'true');
    },
    setManualFormOpen(state, action: PayloadAction<boolean>) {
      state.manualFormOpen = action.payload;
    },
    setReportDetailOpen(state, action: PayloadAction<boolean>) {
      state.reportDetailOpen = action.payload;
    },
    showNotification(state, action: PayloadAction<{ type: 'success' | 'error' | 'info'; message: string }>) {
      state.notification = action.payload;
    },
    clearNotification(state) {
      state.notification = null;
    },
  },
});

export const {
  toggleSidebar, setSidebarCollapsed, startTour, nextTourStep, prevTourStep,
  endTour, setManualFormOpen, setReportDetailOpen, showNotification, clearNotification,
} = uiSlice.actions;
export default uiSlice.reducer;
