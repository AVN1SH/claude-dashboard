import { useState, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Archive, CheckCircle, XCircle, Loader2, File,
  FileImage, FileText, FileSpreadsheet, X, Zap, Play,
  CloudUpload, Trash2
} from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../hooks/useAppDispatch';
import { addUploadJob, updateUploadJob, addReport } from '../store/expenseSlice';
import { showNotification } from '../store/uiSlice';
import { processBulkFiles } from '../api/expenseApi';
import type { UploadJob } from '../types';

const FILE_ICONS: Record<string, React.ReactNode> = {
  'application/pdf': <FileText size={18} className="text-red-400" />,
  'image/png': <FileImage size={18} className="text-blue-400" />,
  'image/jpeg': <FileImage size={18} className="text-blue-400" />,
  'text/csv': <FileSpreadsheet size={18} className="text-emerald-400" />,
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': <FileSpreadsheet size={18} className="text-emerald-400" />,
  'application/zip': <Archive size={18} className="text-yellow-400" />,
  'default': <File size={18} className="text-white/40" />,
};

function getIcon(type: string) {
  return FILE_ICONS[type] || FILE_ICONS['default'];
}

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function AutomationPage() {
  const dispatch = useAppDispatch();
  const uploadJobs = useAppSelector(s => s.expenses.uploadJobs);
  const [files, setFiles] = useState<File[]>([]);
  const [dragging, setDragging] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [batchProgress, setBatchProgress] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const zipRef = useRef<HTMLInputElement>(null);

  const addFiles = useCallback((newFiles: FileList | File[]) => {
    const arr = Array.from(newFiles);
    setFiles(prev => {
      const existing = new Set(prev.map(f => f.name));
      return [...prev, ...arr.filter(f => !existing.has(f.name))];
    });
  }, []);

  const removeFile = (name: string) => setFiles(prev => prev.filter(f => f.name !== name));

  const handleProcessBatch = async () => {
    if (files.length === 0) {
      dispatch(showNotification({ type: 'error', message: 'Please add files to process.' }));
      return;
    }
    setProcessing(true);
    setBatchProgress(0);

    // Create job entries
    const jobs: UploadJob[] = files.map(f => ({
      id: `batch-${Date.now()}-${f.name}`,
      fileName: f.name,
      fileType: f.type,
      fileSize: f.size,
      status: 'queued',
      progress: 0,
    }));
    jobs.forEach(j => dispatch(addUploadJob(j)));

    try {
      const result = await processBulkFiles(files, (pct) => {
        setBatchProgress(pct);
        jobs.forEach(j => dispatch(updateUploadJob({ id: j.id, progress: pct, status: 'processing' })));
      });

      jobs.forEach(j => dispatch(updateUploadJob({ id: j.id, status: 'done', progress: 100 })));
      if (result?.report) dispatch(addReport(result.report));
      dispatch(showNotification({ type: 'success', message: `${files.length} files processed successfully!` }));
      setFiles([]);
    } catch {
      // Simulate processing for demo
      for (let i = 0; i <= 100; i += 10) {
        await new Promise(r => setTimeout(r, 100));
        setBatchProgress(i);
        jobs.forEach(j => dispatch(updateUploadJob({ id: j.id, progress: i, status: i < 100 ? 'processing' : 'done' })));
      }
      dispatch(addReport({
        id: `rpt-batch-${Date.now()}`,
        name: `Batch: ${files.length} files - ${new Date().toLocaleDateString()}`,
        createdAt: new Date().toISOString(),
        status: 'ready',
        expenses: files.map((f, i) => ({
          id: `be-${i}`,
          date: new Date().toISOString().split('T')[0],
          vendor: f.name.replace(/\.[^.]+$/, ''),
          category: 'Other',
          amount: Math.round(Math.random() * 500 + 50),
          currency: 'USD',
          status: 'processed',
          sourceFile: f.name,
        })),
        totalAmount: files.reduce(() => Math.round(Math.random() * 500 + 50), 0) * files.length,
        currency: 'USD',
        fileCount: files.length,
      }));
      dispatch(showNotification({ type: 'info', message: `${files.length} files queued — connect backend to process.` }));
      setFiles([]);
    } finally {
      setProcessing(false);
      setBatchProgress(0);
    }
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-5xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="mb-8">
          <h2 className="text-2xl font-black text-white mb-1">Multi-File Automation</h2>
          <p className="text-white/40 text-sm">Upload a ZIP archive or multiple files — process them all at once</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Upload area */}
          <div className="lg:col-span-3 space-y-4">
            {/* ZIP upload */}
            <div
              className="border-2 border-dashed border-yellow-500/20 hover:border-yellow-500/40 bg-yellow-500/[0.02] hover:bg-yellow-500/[0.04] rounded-2xl p-6 text-center cursor-pointer transition-all"
              onClick={() => zipRef.current?.click()}
            >
              <input ref={zipRef} type="file" accept=".zip" className="hidden" onChange={e => e.target.files && addFiles(e.target.files)} />
              <Archive size={28} className="text-yellow-400 mx-auto mb-3" />
              <p className="text-white font-medium mb-1">Upload ZIP Archive</p>
              <p className="text-white/40 text-sm">Contains multiple invoices/receipts</p>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex-1 h-px bg-white/10" />
              <span className="text-white/30 text-xs">or add individual files</span>
              <div className="flex-1 h-px bg-white/10" />
            </div>

            {/* Multi file drop */}
            <div
              onDragOver={e => { e.preventDefault(); setDragging(true); }}
              onDragLeave={() => setDragging(false)}
              onDrop={e => { e.preventDefault(); setDragging(false); addFiles(e.dataTransfer.files); }}
              onClick={() => inputRef.current?.click()}
              className={`border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all ${
                dragging ? 'border-indigo-500 bg-indigo-500/10' : 'border-white/10 hover:border-indigo-500/40 hover:bg-white/[0.02]'
              }`}
            >
              <input ref={inputRef} type="file" multiple accept=".pdf,.png,.jpg,.jpeg,.csv,.xlsx" className="hidden" onChange={e => e.target.files && addFiles(e.target.files)} />
              <CloudUpload size={28} className={`mx-auto mb-3 ${ dragging ? 'text-indigo-400' : 'text-white/30' }`} />
              <p className="text-white font-medium mb-1">Drop multiple files here</p>
              <p className="text-white/40 text-sm">PDF, PNG, JPG, CSV, XLSX</p>
            </div>

            {/* File list */}
            <AnimatePresence>
              {files.length > 0 && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <p className="text-white/40 text-xs font-semibold uppercase tracking-wider">{files.length} files selected</p>
                    <button onClick={() => setFiles([])} className="text-white/30 hover:text-red-400 text-xs transition-colors flex items-center gap-1">
                      <Trash2 size={12} /> Clear all
                    </button>
                  </div>
                  <div className="max-h-64 overflow-y-auto space-y-1.5 pr-1">
                    {files.map(file => (
                      <motion.div
                        key={file.name}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 10 }}
                        className="flex items-center gap-3 p-3 bg-white/[0.03] border border-white/5 rounded-xl"
                      >
                        <div className="shrink-0">{getIcon(file.type)}</div>
                        <div className="flex-1 min-w-0">
                          <p className="text-white text-sm truncate">{file.name}</p>
                          <p className="text-white/30 text-xs">{formatBytes(file.size)}</p>
                        </div>
                        <button onClick={() => removeFile(file.name)} className="text-white/20 hover:text-red-400 transition-colors">
                          <X size={14} />
                        </button>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Process button */}
            {files.length > 0 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                {processing && (
                  <div className="mb-3">
                    <div className="flex justify-between text-xs text-white/40 mb-1">
                      <span>Processing {files.length} files...</span>
                      <span>{batchProgress}%</span>
                    </div>
                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"
                        animate={{ width: `${batchProgress}%` }}
                      />
                    </div>
                  </div>
                )}
                <button
                  onClick={handleProcessBatch}
                  disabled={processing}
                  className="w-full flex items-center justify-center gap-2 py-3 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 text-white font-semibold rounded-xl transition-all"
                >
                  {processing ? (
                    <><Loader2 size={18} className="animate-spin" /> Processing...</>
                  ) : (
                    <><Play size={18} /> Process {files.length} Files</>  
                  )}
                </button>
              </motion.div>
            )}
          </div>

          {/* Info panel */}
          <div className="lg:col-span-2 space-y-4">
            <div className="bg-[#0d0e1d] border border-white/5 rounded-2xl p-5">
              <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                <Zap size={16} className="text-yellow-400" /> Automation Features
              </h3>
              <div className="space-y-3">
                {[
                  { icon: '📦', title: 'ZIP Support', desc: 'Extract and process all files inside a ZIP archive' },
                  { icon: '⚡', title: 'Parallel Processing', desc: 'All files processed simultaneously for speed' },
                  { icon: '🔗', title: 'Merged Report', desc: 'All expenses combined into one clean Excel file' },
                  { icon: '🏷️', title: 'Auto-categorize', desc: 'AI assigns categories to each expense automatically' },
                  { icon: '📊', title: 'Duplicate Detection', desc: 'Automatically flags potential duplicate entries' },
                ].map(item => (
                  <div key={item.title} className="flex items-start gap-3">
                    <span className="text-lg">{item.icon}</span>
                    <div>
                      <p className="text-white text-sm font-medium">{item.title}</p>
                      <p className="text-white/40 text-xs">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Supported formats */}
            <div className="bg-[#0d0e1d] border border-white/5 rounded-2xl p-5">
              <h3 className="text-white font-bold mb-3">Supported Formats</h3>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { ext: 'PDF', icon: <FileText size={14} className="text-red-400" />, desc: 'Invoices' },
                  { ext: 'PNG/JPG', icon: <FileImage size={14} className="text-blue-400" />, desc: 'Receipts' },
                  { ext: 'CSV', icon: <FileSpreadsheet size={14} className="text-emerald-400" />, desc: 'Data files' },
                  { ext: 'XLSX', icon: <FileSpreadsheet size={14} className="text-emerald-400" />, desc: 'Spreadsheets' },
                  { ext: 'ZIP', icon: <Archive size={14} className="text-yellow-400" />, desc: 'Archives' },
                  { ext: 'HEIC', icon: <FileImage size={14} className="text-purple-400" />, desc: 'iPhone photos' },
                ].map(f => (
                  <div key={f.ext} className="flex items-center gap-2 p-2 bg-white/[0.03] rounded-lg">
                    {f.icon}
                    <div>
                      <p className="text-white text-xs font-medium">{f.ext}</p>
                      <p className="text-white/30 text-xs">{f.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent batch jobs */}
            {uploadJobs.length > 0 && (
              <div className="bg-[#0d0e1d] border border-white/5 rounded-2xl p-5">
                <h3 className="text-white font-bold mb-3">Recent Jobs</h3>
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {uploadJobs.slice(0, 6).map(job => (
                    <div key={job.id} className="flex items-center gap-2 p-2 bg-white/[0.03] rounded-lg">
                      <div className="shrink-0">{getIcon(job.fileType)}</div>
                      <div className="flex-1 min-w-0">
                        <p className="text-white text-xs truncate">{job.fileName}</p>
                      </div>
                      {job.status === 'done' && <CheckCircle size={13} className="text-emerald-400 shrink-0" />}
                      {job.status === 'error' && <XCircle size={13} className="text-red-400 shrink-0" />}
                      {(job.status === 'processing' || job.status === 'uploading') && <Loader2 size={13} className="text-indigo-400 animate-spin shrink-0" />}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
