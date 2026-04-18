import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { Report, UploadJob, AnalyticsData } from '../types';

interface ExpenseState {
  reports: Report[];
  uploadJobs: UploadJob[];
  analytics: AnalyticsData | null;
  loading: boolean;
  error: string | null;
  driveConnected: boolean;
  activeReport: Report | null;
}

const mockReports: Report[] = [
  {
    id: 'rpt-001',
    name: 'Q1 2025 Expenses',
    createdAt: '2025-01-15T10:30:00Z',
    status: 'ready',
    expenses: [
      { id: 'e1', date: '2025-01-05', vendor: 'AWS', category: 'Cloud Services', amount: 1240.50, currency: 'USD', status: 'processed' },
      { id: 'e2', date: '2025-01-10', vendor: 'Slack', category: 'Software', amount: 87.00, currency: 'USD', status: 'processed' },
      { id: 'e3', date: '2025-01-12', vendor: 'Uber Business', category: 'Travel', amount: 45.20, currency: 'USD', status: 'processed' },
    ],
    totalAmount: 1372.70,
    currency: 'USD',
    fileCount: 3,
  },
  {
    id: 'rpt-002',
    name: 'February Office Supplies',
    createdAt: '2025-02-20T14:00:00Z',
    status: 'ready',
    expenses: [
      { id: 'e4', date: '2025-02-03', vendor: 'Staples', category: 'Office Supplies', amount: 234.00, currency: 'USD', status: 'processed' },
      { id: 'e5', date: '2025-02-08', vendor: 'Amazon Business', category: 'Office Supplies', amount: 567.80, currency: 'USD', status: 'processed' },
    ],
    totalAmount: 801.80,
    currency: 'USD',
    fileCount: 2,
  },
  {
    id: 'rpt-003',
    name: 'March Travel Report',
    createdAt: '2025-03-28T09:15:00Z',
    status: 'processing',
    expenses: [],
    totalAmount: 0,
    currency: 'USD',
    fileCount: 5,
  },
];

const mockAnalytics: AnalyticsData = {
  totalExpenses: 47,
  totalAmount: 12450.30,
  avgAmount: 264.90,
  topCategory: 'Cloud Services',
  categoryBreakdown: [
    { category: 'Cloud Services', amount: 4200, count: 8, percentage: 33.7, color: '#6366f1' },
    { category: 'Travel', amount: 2800, count: 12, percentage: 22.5, color: '#22d3ee' },
    { category: 'Software', amount: 2100, count: 9, percentage: 16.9, color: '#10b981' },
    { category: 'Office Supplies', amount: 1600, count: 11, percentage: 12.9, color: '#f59e0b' },
    { category: 'Marketing', amount: 1050, count: 4, percentage: 8.4, color: '#ec4899' },
    { category: 'Other', amount: 700.30, count: 3, percentage: 5.6, color: '#8b5cf6' },
  ],
  monthlyTrend: [
    { month: 'Oct', amount: 1800, count: 6 },
    { month: 'Nov', amount: 2200, count: 8 },
    { month: 'Dec', amount: 1600, count: 5 },
    { month: 'Jan', amount: 2800, count: 10 },
    { month: 'Feb', amount: 2100, count: 9 },
    { month: 'Mar', amount: 1950.30, count: 9 },
  ],
  recentExpenses: [
    { id: 'e1', date: '2025-03-28', vendor: 'AWS', category: 'Cloud Services', amount: 1240.50, currency: 'USD', status: 'processed' },
    { id: 'e2', date: '2025-03-25', vendor: 'Delta Airlines', category: 'Travel', amount: 450.00, currency: 'USD', status: 'processed' },
    { id: 'e3', date: '2025-03-22', vendor: 'Notion', category: 'Software', amount: 16.00, currency: 'USD', status: 'processed' },
    { id: 'e4', date: '2025-03-20', vendor: 'Marriott Hotels', category: 'Travel', amount: 320.00, currency: 'USD', status: 'processed' },
    { id: 'e5', date: '2025-03-18', vendor: 'Office Depot', category: 'Office Supplies', amount: 89.50, currency: 'USD', status: 'processed' },
  ],
};

const initialState: ExpenseState = {
  reports: mockReports,
  uploadJobs: [],
  analytics: mockAnalytics,
  loading: false,
  error: null,
  driveConnected: false,
  activeReport: null,
};

const expenseSlice = createSlice({
  name: 'expenses',
  initialState,
  reducers: {
    setLoading(state, action: PayloadAction<boolean>) {
      state.loading = action.payload;
    },
    setError(state, action: PayloadAction<string | null>) {
      state.error = action.payload;
    },
    addReport(state, action: PayloadAction<Report>) {
      state.reports.unshift(action.payload);
    },
    updateReport(state, action: PayloadAction<Report>) {
      const idx = state.reports.findIndex(r => r.id === action.payload.id);
      if (idx !== -1) state.reports[idx] = action.payload;
    },
    setActiveReport(state, action: PayloadAction<Report | null>) {
      state.activeReport = action.payload;
    },
    addUploadJob(state, action: PayloadAction<UploadJob>) {
      state.uploadJobs.unshift(action.payload);
    },
    updateUploadJob(state, action: PayloadAction<Partial<UploadJob> & { id: string }>) {
      const idx = state.uploadJobs.findIndex(j => j.id === action.payload.id);
      if (idx !== -1) state.uploadJobs[idx] = { ...state.uploadJobs[idx], ...action.payload };
    },
    clearUploadJobs(state) {
      state.uploadJobs = [];
    },
    setDriveConnected(state, action: PayloadAction<boolean>) {
      state.driveConnected = action.payload;
    },
    setAnalytics(state, action: PayloadAction<AnalyticsData>) {
      state.analytics = action.payload;
    },
  },
});

export const {
  setLoading, setError, addReport, updateReport, setActiveReport,
  addUploadJob, updateUploadJob, clearUploadJobs, setDriveConnected, setAnalytics,
} = expenseSlice.actions;
export default expenseSlice.reducer;
