import React, { useState, useRef } from 'react';
import { X, Upload, FileText, CheckCircle2, AlertCircle, Sparkles } from 'lucide-react';
import { parseCSV } from '../utils/csvHelper';
import { Lead } from '../types';

interface UploadCSVModalProps {
  isOpen: boolean;
  onClose: () => void;
  onImportLeads: (leads: Partial<Lead>[], batchName: string) => void;
}

export const UploadCSVModal: React.FC<UploadCSVModalProps> = ({
  isOpen,
  onClose,
  onImportLeads,
}) => {
  const [activeMode, setActiveMode] = useState<'upload' | 'paste'>('upload');
  const [dragActive, setDragActive] = useState(false);
  const [parsedLeads, setParsedLeads] = useState<Partial<Lead>[]>([]);
  const [fileName, setFileName] = useState<string>('');
  const [pasteText, setPasteText] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleFileChange = (file: File) => {
    setError(null);
    setFileName(file.name);
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const text = e.target?.result as string;
        const leads = parseCSV(text);
        if (leads.length === 0) {
          setError('No valid lead rows detected in the CSV. Please ensure headers are present.');
          setParsedLeads([]);
        } else {
          setParsedLeads(leads);
        }
      } catch (err: any) {
        setError(err.message || 'Error parsing CSV file');
        setParsedLeads([]);
      }
    };
    reader.readAsText(file);
  };

  const handlePasteChange = (text: string) => {
    setPasteText(text);
    setError(null);
    if (!text.trim()) {
      setParsedLeads([]);
      return;
    }
    try {
      const leads = parseCSV(text);
      if (leads.length === 0) {
        setError('No valid rows found in pasted text. Expected comma-separated or tab-separated columns.');
        setParsedLeads([]);
      } else {
        setParsedLeads(leads);
      }
    } catch (err: any) {
      setError('Failed to parse text: ' + err.message);
      setParsedLeads([]);
    }
  };

  const loadSampleCSV = () => {
    const sample = `Company,Contact Name,Title,Employees,Industry,Current HR Stack,Hiring Signal
Optima Digital,Ritu Saxena,Head of People,180,IT & Software Services,Excel + Manual Leave Notes,Hiring 20 developers
Vanguard Biotech,Dr. Siddharth Jain,Director of Operations,240,Healthcare & HealthTech,Tally Payroll only,Expanding diagnostic labs
SwiftRoute Logistics,Anand Verma,VP HR,420,Logistics & Supply Chain,Disconnected Biometric thumb machines,Opening 3 regional hubs
Crafted Coffee Co,Rohan Das,Owner,12,Food & Beverage,Paper register,2 retail stores`;
    setActiveMode('paste');
    handlePasteChange(sample);
  };

  const handleConfirmImport = () => {
    if (parsedLeads.length === 0) return;
    const batchName = fileName || `CSV Import (${parsedLeads.length} leads)`;
    onImportLeads(parsedLeads, batchName);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-[#FDFCFB] border border-[#E5E5E5] w-full max-w-xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden animate-in fade-in duration-150">
        {/* Header */}
        <div className="p-5 border-b border-[#E5E5E5] bg-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-[#F9F9F7] border border-[#E5E5E5] text-[#1A1A1A]">
              <Upload className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-xl font-serif italic text-[#1A1A1A]">Import Leads Dataset</h2>
              <p className="text-xs text-[#666]">
                Upload Apollo.io exports, LinkedIn scrapes, or custom lead CSVs
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-[#777] hover:text-[#1A1A1A] bg-white hover:bg-[#F9F9F7] border border-[#E5E5E5] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tab switcher */}
        <div className="flex border-b border-[#E5E5E5] px-6 bg-white text-xs">
          <button
            onClick={() => setActiveMode('upload')}
            className={`py-3 px-4 font-mono text-[11px] uppercase tracking-wider border-b-2 transition-colors ${
              activeMode === 'upload'
                ? 'border-[#1A1A1A] text-[#1A1A1A] font-bold'
                : 'border-transparent text-[#777] hover:text-[#1A1A1A]'
            }`}
          >
            Upload CSV File
          </button>
          <button
            onClick={() => setActiveMode('paste')}
            className={`py-3 px-4 font-mono text-[11px] uppercase tracking-wider border-b-2 transition-colors ${
              activeMode === 'paste'
                ? 'border-[#1A1A1A] text-[#1A1A1A] font-bold'
                : 'border-transparent text-[#777] hover:text-[#1A1A1A]'
            }`}
          >
            Paste Raw CSV / Text
          </button>
          <div className="ml-auto flex items-center">
            <button
              onClick={loadSampleCSV}
              className="text-[11px] font-mono text-[#666] hover:text-[#1A1A1A] underline font-normal"
            >
              Load Sample Format
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4 text-xs">
          {activeMode === 'upload' ? (
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setDragActive(true);
              }}
              onDragLeave={() => setDragActive(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragActive(false);
                if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                  handleFileChange(e.dataTransfer.files[0]);
                }
              }}
              onClick={() => fileInputRef.current?.click()}
              className={`border-2 border-dashed p-8 text-center cursor-pointer transition-all ${
                dragActive
                  ? 'border-[#1A1A1A] bg-[#F9F9F7]'
                  : 'border-[#D5D5D5] bg-white hover:border-[#1A1A1A]'
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept=".csv,.txt,.tsv"
                className="hidden"
                onChange={(e) => {
                  if (e.target.files && e.target.files[0]) {
                    handleFileChange(e.target.files[0]);
                  }
                }}
              />
              <FileText className="w-9 h-9 text-[#1A1A1A] mx-auto mb-3" />
              <p className="text-base font-serif italic text-[#1A1A1A]">
                {fileName ? fileName : 'Drop your CSV file here, or click to browse'}
              </p>
              <p className="text-xs text-[#666] mt-1">
                Supports Apollo.io exports, LinkedIn Scrape CSV, HubSpot exports, or custom lists.
              </p>
            </div>
          ) : (
            <div>
              <label className="text-[#666] block mb-1 font-mono text-[11px]">
                Paste CSV or Table Data (with header row):
              </label>
              <textarea
                rows={6}
                value={pasteText}
                onChange={(e) => handlePasteChange(e.target.value)}
                placeholder="Company,Contact Name,Title,Employees,Industry,Current HR Stack..."
                className="w-full bg-white text-[#1A1A1A] font-mono text-xs p-3 border border-[#E5E5E5] focus:outline-none focus:border-[#1A1A1A]"
              />
            </div>
          )}

          {error && (
            <div className="p-3 bg-[#FFF5F5] border border-[#F0D5D5] text-[#A34444] text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {parsedLeads.length > 0 && (
            <div className="bg-white border border-[#E5E5E5] p-4 space-y-2">
              <div className="flex items-center justify-between text-emerald-700 font-semibold font-mono text-xs">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" />
                  Successfully parsed {parsedLeads.length} leads
                </span>
                <span className="text-[#777]">Ready to Score</span>
              </div>
              <div className="max-h-36 overflow-y-auto divide-y divide-[#E5E5E5] text-[11px] pt-1 font-mono">
                {parsedLeads.slice(0, 5).map((l, i) => (
                  <div key={i} className="py-1.5 flex justify-between text-[#333]">
                    <span className="font-semibold text-[#1A1A1A] truncate max-w-[180px]">
                      {l.companyName}
                    </span>
                    <span className="text-[#777]">{l.employeeCount} emp</span>
                    <span className="text-[#777] truncate max-w-[140px]">{l.industry}</span>
                  </div>
                ))}
                {parsedLeads.length > 5 && (
                  <div className="py-1 text-[#888] text-center italic font-serif">
                    + {parsedLeads.length - 5} more leads...
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-[#E5E5E5] bg-white flex items-center justify-between">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-mono uppercase tracking-wider text-[#666] hover:text-[#1A1A1A] border border-[#E5E5E5] bg-white hover:bg-[#F9F9F7] transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleConfirmImport}
            disabled={parsedLeads.length === 0}
            className="flex items-center gap-1.5 px-4 py-2 text-xs font-mono uppercase tracking-wider text-white bg-[#1A1A1A] hover:bg-[#333] disabled:opacity-40 transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Import &amp; Score ({parsedLeads.length} Leads)</span>
          </button>
        </div>
      </div>
    </div>
  );
};
