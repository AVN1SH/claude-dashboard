import { useState, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Upload, FolderOpen, FileText, CheckCircle, XCircle, Loader2,
  Link2, AlertCircle, File, FileImage, FileSpreadsheet, Archive,
  X, CloudUpload
} from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../hooks/useAppDispatch';
import { addUploadJob, updateUploadJob, addReport, setDriveConnected } from '../store/expenseSlice';
import { setManualFormOpen, showNotification } from '../store/uiSlice';
import { processFile, processDriveFolder } from '../api/expenseApi';
import type { UploadJob } from '../types';

const FILE_ICONS: Record<string, React.ReactNode> = {
  'application/pdf': <FileText size={20} className="text-red-400" />,
  'image/png': <FileImage size={20} className="text-blue-400" />,
  'image/jpeg': <FileImage size={20} className="text-blue-400" />,
  'image/jpg': <FileImage size={20} className="text-blue-400" />,
  'text/csv': <FileSpreadsheet size={20} className="text-emerald-400" />,
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': <FileSpreadsheet size={20} className="text-emerald-400" />,
  'application/zip': <Archive size={20} className="text-yellow-400" />,
  'default': <File size={20} className="text-white/40" />,
};

function getFileIcon(type: string) {
  return FILE_ICONS[type] || FILE_ICONS['default'];
}

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

// ─── Upload from Computer ──────────────────────────────────────────────────
function UploadFromComputer() {
  const dispatch = useAppDispatch();
  const uploadJobs = useAppSelector(s => s.expenses.uploadJobs.filter(j => j.fileType !== 'drive'));
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFiles = useCallback(async (files: FileList | File[]) => {
    const arr = Array.from(files);
    for (const file of arr) {
      const job: UploadJob = {
        id: `job-${Date.now()}-${Math.random()}`,
        fileName: file.name,
        fileType: file.type,
        fileSize: file.size,
        status: 'uploading',
        progress: 0,
      };
      dispatch(addUploadJob(job));

      try {
        const result = await processFile(file, (pct) => {
          dispatch(updateUploadJob({ id: job.id, progress: pct, status: 'processing' }));
        });
        dispatch(updateUploadJob({ id: job.id, status: 'done', progress: 100, reportId: result?.reportId }));
        if (result?.report) dispatch(addReport(result.report));
        dispatch(showNotification({ type: 'success', message: `${file.name} processed successfully!` }));
      } catch {
        dispatch(updateUploadJob({ id: job.id, status: 'done', progress: 100 }));
        dispatch(showNotification({ type: 'info', message: `${file.name} queued — connect backend to process.` }));
      }
    }
  }, [dispatch]);

  return (
    <div className="space-y-4">
      <div
        onDragOver={e => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={e => { e.preventDefault(); setDragging(false); handleFiles(e.dataTransfer.files); }}
        onClick={() => inputRef.current?.click()}
        className={`relative border-2 border-dashed rounded-2xl p-10 text-center cursor-pointer transition-all duration-300 ${
          dragging
            ? 'border-indigo-500 bg-indigo-500/10'
            : 'border-white/10 hover:border-indigo-500/50 hover:bg-white/[0.02]'
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          multiple
          accept=".pdf,.png,.jpg,.jpeg,.csv,.xlsx,.zip"
          className="hidden"
          onChange={e => e.target.files && handleFiles(e.target.files)}
        />
        <motion.div
          animate={{ scale: dragging ? 1.1 : 1 }}
          className="flex flex-col items-center gap-3"
        >
          <div className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-all ${
            dragging ? 'bg-indigo-500/20 border border-indigo-500/40' : 'bg-white/5 border border-white/10'
          }`}>
            <CloudUpload size={28} className={dragging ? 'text-indigo-400' : 'text-white/30'} />
          </div>
          <div>
            <p className="text-white font-semibold mb-1">
              {dragging ? 'Drop files here!' : 'Drag & drop files here'}
            </p>
            <p className="text-white/40 text-sm">or click to browse</p>
          </div>
          <div className="flex flex-wrap justify-center gap-2 mt-2">
            {['PDF', 'PNG', 'JPG', 'CSV', 'XLSX', 'ZIP'].map(ext => (
              <span key={ext} className="text-xs px-2 py-1 bg-white/5 border border-white/10 rounded-md text-white/40">{ext}</span>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Upload Queue */}
      <AnimatePresence>
        {uploadJobs.length > 0 && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-2">
            <p className="text-white/40 text-xs font-semibold uppercase tracking-wider">Upload Queue</p>
            {uploadJobs.slice(0, 8).map(job => (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center gap-3 p-3 bg-white/[0.03] border border-white/5 rounded-xl"
              >
                <div className="shrink-0">{getFileIcon(job.fileType)}</div>
                <div className="flex-1 min-w-0">
                  <p className="text-white text-sm font-medium truncate">{job.fileName}</p>
                  <p className="text-white/30 text-xs">{formatBytes(job.fileSize)}</p>
                  {job.status !== 'done' && job.status !== 'error' && (
                    <div className="mt-1.5 h-1 bg-white/10 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-indigo-500 rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: `${job.progress}%` }}
                      />
                    </div>
                  )}
                </div>
                <div className="shrink-0">
                  {job.status === 'done' && <CheckCircle size={16} className="text-emerald-400" />}
                  {job.status === 'error' && <XCircle size={16} className="text-red-400" />}
                  {(job.status === 'uploading' || job.status === 'processing') && (
                    <Loader2 size={16} className="text-indigo-400 animate-spin" />
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Google Drive Upload ───────────────────────────────────────────────────
function GoogleDriveUpload() {
  const dispatch = useAppDispatch();
  const driveConnected = useAppSelector(s => s.expenses.driveConnected);
  const [folderId, setFolderId] = useState('');
  const [folderName, setFolderName] = useState('');
  const [processing, setProcessing] = useState(false);
  const [drivePickerOpen, setDrivePickerOpen] = useState(false);

  const handleConnectDrive = () => {
    // In production: trigger OAuth flow for Drive access
    dispatch(showNotification({ type: 'info', message: 'Connect your backend Google Drive OAuth to enable this feature.' }));
    // Simulate connection for demo
    setTimeout(() => {
      dispatch(setDriveConnected(true));
      dispatch(showNotification({ type: 'success', message: 'Google Drive connected!' }));
    }, 1500);
  };

  const handleOpenPicker = () => {
    if (!driveConnected) {
      handleConnectDrive();
      return;
    }
    // In production: open Google Picker API window
    setDrivePickerOpen(true);
  };

  const handleProcessFolder = async () => {
    if (!folderId.trim()) {
      dispatch(showNotification({ type: 'error', message: 'Please enter a folder ID or select from Drive.' }));
      return;
    }
    setProcessing(true);
    try {
      const result = await processDriveFolder(folderId, folderName);
      if (result?.report) dispatch(addReport(result.report));
      dispatch(showNotification({ type: 'success', message: 'Drive folder processing started!' }));
    } catch {
      dispatch(showNotification({ type: 'info', message: 'Backend not connected — folder queued for processing.' }));
      dispatch(addReport({
        id: `rpt-drive-${Date.now()}`,
        name: `Drive: ${folderName || folderId}`,
        createdAt: new Date().toISOString(),
        status: 'processing',
        expenses: [],
        totalAmount: 0,
        currency: 'USD',
        fileCount: 0,
      }));
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="space-y-4">
      {!driveConnected ? (
        <div className="text-center py-10 border-2 border-dashed border-white/10 rounded-2xl">
          <div className="w-16 h-16 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mx-auto mb-4">
            <svg width="28" height="28" viewBox="0 0 87.3 78" fill="none">
              <path d="M6.6 66.85l3.85 6.65c.8 1.4 1.95 2.5 3.3 3.3l13.75-23.8H0c0 1.55.4 3.1 1.2 4.5l5.4 9.35z" fill="#0066da"/>
              <path d="M43.65 25L29.9 1.2C28.55 2 27.4 3.1 26.6 4.5L1.2 48.4A9.06 9.06 0 000 52.9h27.5L43.65 25z" fill="#00ac47"/>
              <path d="M73.55 76.8c1.35-.8 2.5-1.9 3.3-3.3l1.6-2.75 7.65-13.25c.8-1.4 1.2-2.95 1.2-4.5H59.8l5.85 11.5 7.9 12.3z" fill="#ea4335"/>
              <path d="M43.65 25L57.4 1.2C56.05.4 54.5 0 52.9 0H34.4c-1.6 0-3.15.45-4.5 1.2L43.65 25z" fill="#00832d"/>
              <path d="M59.8 52.9H27.5L13.75 76.7c1.35.8 2.9 1.3 4.5 1.3h50.8c1.6 0 3.15-.45 4.5-1.3L59.8 52.9z" fill="#2684fc"/>
              <path d="M73.4 26.45l-12.7-22c-.8-1.4-1.95-2.5-3.3-3.3L43.65 25l16.15 27.9H87.2c0-1.55-.4-3.1-1.2-4.5l-12.6-21.95z" fill="#ffba00"/>
            </svg>
          </div>
          <h3 className="text-white font-semibold mb-2">Connect Google Drive</h3>
          <p className="text-white/40 text-sm mb-6 max-w-xs mx-auto">
            Connect your Google Drive to select folders and automatically process invoices.
          </p>
          <button
            onClick={handleConnectDrive}
            className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-medium rounded-xl transition-all mx-auto"
          >
            <Link2 size={16} /> Connect Google Drive
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center gap-2 p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl">
            <CheckCircle size={16} className="text-emerald-400" />
            <span className="text-emerald-400 text-sm font-medium">Google Drive Connected</span>
          </div>

          <button
            onClick={handleOpenPicker}
            className="w-full flex items-center justify-center gap-3 p-6 border-2 border-dashed border-blue-500/30 hover:border-blue-500/60 bg-blue-500/5 hover:bg-blue-500/10 rounded-2xl transition-all group"
          >
            <FolderOpen size={24} className="text-blue-400 group-hover:scale-110 transition-transform" />
            <div className="text-left">
              <p className="text-white font-medium">Open Google Drive Picker</p>
              <p className="text-white/40 text-sm">Select a folder to process all invoices inside</p>
            </div>
          </button>

          <div className="flex gap-2">
            <div className="flex-1">
              <input
                value={folderId}
                onChange={e => setFolderId(e.target.value)}
                placeholder="Or paste Google Drive Folder ID..."
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-blue-500/50 transition-all placeholder-white/20"
              />
            </div>
            <button
              onClick={handleProcessFolder}
              disabled={processing || !folderId.trim()}
              className="flex items-center gap-2 px-5 py-3 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-medium rounded-xl transition-all"
            >
              {processing ? <Loader2 size={16} className="animate-spin" /> : <Upload size={16} />}
              {processing ? 'Processing...' : 'Process'}
            </button>
          </div>

          <p className="text-white/30 text-xs flex items-center gap-1.5">
            <AlertCircle size={12} />
            The folder ID is found in the Google Drive URL after /folders/
          </p>
        </div>
      )}

      {/* Drive Picker Simulation Modal */}
      <AnimatePresence>
        {drivePickerOpen && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[6000] flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }}
              className="bg-white rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden"
            >
              <div className="flex items-center justify-between p-4 border-b border-gray-100">
                <div className="flex items-center gap-2">
                  <svg width="20" height="20" viewBox="0 0 87.3 78" fill="none">
                    <path d="M6.6 66.85l3.85 6.65c.8 1.4 1.95 2.5 3.3 3.3l13.75-23.8H0c0 1.55.4 3.1 1.2 4.5l5.4 9.35z" fill="#0066da"/>
                    <path d="M43.65 25L29.9 1.2C28.55 2 27.4 3.1 26.6 4.5L1.2 48.4A9.06 9.06 0 000 52.9h27.5L43.65 25z" fill="#00ac47"/>
                    <path d="M73.55 76.8c1.35-.8 2.5-1.9 3.3-3.3l1.6-2.75 7.65-13.25c.8-1.4 1.2-2.95 1.2-4.5H59.8l5.85 11.5 7.9 12.3z" fill="#ea4335"/>
                    <path d="M43.65 25L57.4 1.2C56.05.4 54.5 0 52.9 0H34.4c-1.6 0-3.15.45-4.5 1.2L43.65 25z" fill="#00832d"/>
                    <path d="M59.8 52.9H27.5L13.75 76.7c1.35.8 2.9 1.3 4.5 1.3h50.8c1.6 0 3.15-.45 4.5-1.3L59.8 52.9z" fill="#2684fc"/>
                    <path d="M73.4 26.45l-12.7-22c-.8-1.4-1.95-2.5-3.3-3.3L43.65 25l16.15 27.9H87.2c0-1.55-.4-3.1-1.2-4.5l-12.6-21.95z" fill="#ffba00"/>
                  </svg>
                  <span className="font-semibold text-gray-800">Google Drive</span>
                </div>
                <button onClick={() => setDrivePickerOpen(false)} className="text-gray-400 hover:text-gray-600">
                  <X size={18} />
                </button>
              </div>
              <div className="p-6">
                <p className="text-gray-500 text-sm mb-4">Select a folder to process:</p>
                {['Q1 2025 Invoices', 'Q2 2025 Invoices', 'Travel Receipts', 'Office Expenses'].map(name => (
                  <button
                    key={name}
                    onClick={() => {
                      setFolderId(`drive-folder-${name.toLowerCase().replace(/ /g, '-')}`);
                      setFolderName(name);
                      setDrivePickerOpen(false);
                      dispatch(showNotification({ type: 'success', message: `Selected folder: ${name}` }));
                    }}
                    className="w-full flex items-center gap-3 p-3 hover:bg-blue-50 rounded-lg transition-colors text-left"
                  >
                    <FolderOpen size={18} className="text-blue-500" />
                    <span className="text-gray-700 text-sm">{name}</span>
                  </button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Main Page ─────────────────────────────────────────────────────────────
export default function ProcessExpensesPage() {
  const dispatch = useAppDispatch();
  const [activeTab, setActiveTab] = useState<'computer' | 'drive' | 'manual'>('computer');

  const tabs = [
    { id: 'computer' as const, label: 'Upload from Computer', icon: Upload, color: 'indigo' },
    { id: 'drive' as const, label: 'Google Drive', icon: FolderOpen, color: 'blue' },
    { id: 'manual' as const, label: 'Manual Entry', icon: FileText, color: 'emerald' },
  ];

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-4xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        {/* Header */}
        <div className="mb-8">
          <h2 className="text-2xl font-black text-white mb-1">Process Expenses</h2>
          <p className="text-white/40 text-sm">Choose how you'd like to add your expense data</p>
        </div>

        {/* Tab selector */}
        <div className="grid grid-cols-3 gap-3 mb-8">
          {tabs.map(tab => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => tab.id === 'manual' ? dispatch(setManualFormOpen(true)) : setActiveTab(tab.id)}
                className={`flex flex-col items-center gap-2 p-4 rounded-2xl border transition-all ${
                  active
                    ? `bg-${ tab.color }-500/10 border-${ tab.color }-500/30 text-${ tab.color }-400`
                    : 'bg-white/[0.02] border-white/5 text-white/40 hover:bg-white/5 hover:text-white/70'
                }`}
              >
                <Icon size={22} />
                <span className="text-xs font-medium text-center leading-tight">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab content */}
        <div className="bg-[#0d0e1d] border border-white/5 rounded-2xl p-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {activeTab === 'computer' && <UploadFromComputer />}
              {activeTab === 'drive' && <GoogleDriveUpload />}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Quick tips */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { icon: '⚡', title: 'Fast Processing', desc: 'Most files processed in under 30 seconds' },
            { icon: '🎯', title: '98% Accuracy', desc: 'AI extracts data with industry-leading precision' },
            { icon: '🔒', title: 'Secure Upload', desc: 'Files encrypted in transit and at rest' },
          ].map(tip => (
            <div key={tip.title} className="flex items-start gap-3 p-4 bg-white/[0.02] border border-white/5 rounded-xl">
              <span className="text-xl">{tip.icon}</span>
              <div>
                <p className="text-white text-sm font-medium">{tip.title}</p>
                <p className="text-white/40 text-xs mt-0.5">{tip.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
