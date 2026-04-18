// ============================================================
// API ROUTES — Replace BASE_URL with your backend endpoint
// ============================================================

export const BASE_URL = 'https://YOUR_BACKEND_URL';

export const ROUTES = {
  // Auth
  AUTH_GOOGLE_URL: `${BASE_URL}/auth/google/url`,
  AUTH_GOOGLE_CALLBACK: `${BASE_URL}/auth/google/callback`,

  // Expense Processing
  PROCESS_FILE: `${BASE_URL}/expenses/process/file`,
  PROCESS_DRIVE_FOLDER: `${BASE_URL}/expenses/process/drive`,
  PROCESS_MANUAL: `${BASE_URL}/expenses/process/manual`,
  PROCESS_BULK: `${BASE_URL}/expenses/process/bulk`,

  // Reports
  REPORTS_LIST: `${BASE_URL}/reports`,
  REPORT_BY_ID: (id: string) => `${BASE_URL}/reports/${id}`,
  REPORT_DOWNLOAD: (id: string) => `${BASE_URL}/reports/${id}/download`,

  // Analytics
  ANALYTICS: `${BASE_URL}/analytics`,
  ANALYTICS_CATEGORY: `${BASE_URL}/analytics/categories`,
  ANALYTICS_TRENDS: `${BASE_URL}/analytics/trends`,

  // Google Drive
  DRIVE_CONNECT: `${BASE_URL}/drive/connect`,
  DRIVE_STATUS: `${BASE_URL}/drive/status`,
  DRIVE_FILES: `${BASE_URL}/drive/files`,
};
