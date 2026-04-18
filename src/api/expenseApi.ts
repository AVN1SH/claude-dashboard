import axiosClient from './axiosClient';
import { ROUTES } from './routes';
import type { ManualExpenseForm } from '../types';

// Process a single file (PDF, image, CSV, etc.)
export const processFile = async (
  file: File,
  onUploadProgress?: (pct: number) => void
) => {
  const formData = new FormData();
  formData.append('file', file);
  const response = await axiosClient.post(ROUTES.PROCESS_FILE, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
    onUploadProgress: (e) => {
      if (onUploadProgress && e.total) {
        onUploadProgress(Math.round((e.loaded * 100) / e.total));
      }
    },
  });
  return response.data; // { reportId, report }
};

// Process a Google Drive folder by folder ID
export const processDriveFolder = async (folderId: string, folderName?: string) => {
  const response = await axiosClient.post(ROUTES.PROCESS_DRIVE_FOLDER, {
    folderId,
    folderName,
  });
  return response.data;
};

// Process manual form entry
export const processManualEntry = async (form: ManualExpenseForm) => {
  const response = await axiosClient.post(ROUTES.PROCESS_MANUAL, form);
  return response.data;
};

// Process a ZIP file with multiple expenses
export const processBulkFiles = async (
  files: File[],
  onUploadProgress?: (pct: number) => void
) => {
  const formData = new FormData();
  files.forEach((f) => formData.append('files', f));
  const response = await axiosClient.post(ROUTES.PROCESS_BULK, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
    onUploadProgress: (e) => {
      if (onUploadProgress && e.total) {
        onUploadProgress(Math.round((e.loaded * 100) / e.total));
      }
    },
  });
  return response.data;
};

// Fetch all reports
export const fetchReports = async () => {
  const response = await axiosClient.get(ROUTES.REPORTS_LIST);
  return response.data;
};

// Fetch single report by ID
export const fetchReportById = async (id: string) => {
  const response = await axiosClient.get(ROUTES.REPORT_BY_ID(id));
  return response.data;
};

// Download report as Excel
export const downloadReport = async (id: string, name: string) => {
  const response = await axiosClient.get(ROUTES.REPORT_DOWNLOAD(id), {
    responseType: 'blob',
  });
  const url = window.URL.createObjectURL(new Blob([response.data]));
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', `${name}.xlsx`);
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.URL.revokeObjectURL(url);
};

// Fetch analytics
export const fetchAnalytics = async () => {
  const response = await axiosClient.get(ROUTES.ANALYTICS);
  return response.data;
};
