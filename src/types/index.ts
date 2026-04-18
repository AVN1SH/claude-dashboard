export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  accessToken?: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  loading: boolean;
  error: string | null;
}

export interface Expense {
  id: string;
  date: string;
  vendor: string;
  category: string;
  amount: number;
  currency: string;
  description?: string;
  status: 'pending' | 'processed' | 'error';
  sourceFile?: string;
}

export interface Report {
  id: string;
  name: string;
  createdAt: string;
  status: 'processing' | 'ready' | 'error';
  expenses: Expense[];
  totalAmount: number;
  currency: string;
  downloadUrl?: string;
  fileCount?: number;
}

export interface UploadJob {
  id: string;
  fileName: string;
  fileType: string;
  fileSize: number;
  status: 'queued' | 'uploading' | 'processing' | 'done' | 'error';
  progress: number;
  reportId?: string;
  error?: string;
}

export interface DriveFile {
  id: string;
  name: string;
  mimeType: string;
  size?: number;
  modifiedTime?: string;
}

export interface CategoryBreakdown {
  category: string;
  amount: number;
  count: number;
  percentage: number;
  color: string;
}

export interface MonthlyTrend {
  month: string;
  amount: number;
  count: number;
}

export interface AnalyticsData {
  totalExpenses: number;
  totalAmount: number;
  avgAmount: number;
  topCategory: string;
  categoryBreakdown: CategoryBreakdown[];
  monthlyTrend: MonthlyTrend[];
  recentExpenses: Expense[];
}

export interface ManualExpenseForm {
  vendor: string;
  date: string;
  amount: string;
  currency: string;
  category: string;
  description: string;
  taxAmount?: string;
  invoiceNumber?: string;
}
