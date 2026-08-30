import React from 'react';
import { 
  Sparkles, 
  Download, 
  Upload, 
  Plus, 
  Settings2, 
  RefreshCw, 
  Database,
  Layers,
  FileSpreadsheet,
  HelpCircle
} from 'lucide-react';
import { DatasetPreset } from '../types';

interface HeaderProps {
  presets: DatasetPreset[];
  selectedPresetId: string;
  onSelectPreset: (id: string) => void;
  onOpenUpload: () => void;
  onOpenAddLead: () => void;
  onOpenSettings: () => void;
  onOpenHowScoringWorks?: () => void;
  onExportCSV: () => void;
  onBatchAIScore: () => void;
  isBatchScoring: boolean;
  totalLeadsCount: number;
  unscoredCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  presets,
  selectedPresetId,
  onSelectPreset,
  onOpenUpload,
  onOpenAddLead,
  onOpenSettings,
  onOpenHowScoringWorks,
  onExportCSV,
  onBatchAIScore,
  isBatchScoring,
  totalLeadsCount,
  unscoredCount,
}) => {
  return (
    <header className="border-b border-[#E5E5E5] bg-[#FDFCFB]/95 backdrop-blur-xs sticky top-0 z-30 px-4 sm:px-8 lg:px-12 py-4">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
        {/* Brand & ICP Identifier with Editorial Typography */}
        <div className="space-y-1">
          <div className="flex flex-wrap items-baseline gap-3">
            <h1 className="text-3xl sm:text-4xl font-serif italic font-light tracking-tight text-[#1A1A1A]">
              Find Right <span className="not-italic font-bold font-serif">ICP</span>
            </h1>
            <span className="text-[10px] font-mono uppercase tracking-widest px-2 py-0.5 border border-[#1A1A1A] text-[#1A1A1A] bg-transparent">
              LeadFit Engine
            </span>
          </div>
          <p className="text-[10px] uppercase tracking-[0.25em] font-medium text-[#777]">
            Lead Intelligence &amp; ICP Qualification Engine
          </p>
        </div>

        {/* Action Controls & Preset Dropdown */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Preset Selector */}
          <div className="relative flex items-center">
            <Database className="w-3.5 h-3.5 text-[#777] absolute left-3 pointer-events-none" />
            <select
              id="dataset-preset-select"
              aria-label="Select Dataset Preset"
              value={selectedPresetId}
              onChange={(e) => onSelectPreset(e.target.value)}
              className="bg-white hover:bg-[#F9F9F7] text-[#1A1A1A] text-xs font-mono pl-8 pr-7 py-2 border border-[#E5E5E5] focus:outline-none focus:border-[#1A1A1A] transition-colors appearance-none cursor-pointer"
            >
              {presets.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
              <option value="custom">Custom Import Batch ({totalLeadsCount} leads)</option>
            </select>
          </div>

          {/* Import CSV */}
          <button
            id="btn-import-csv"
            onClick={onOpenUpload}
            className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#1A1A1A] bg-white hover:bg-[#F9F9F7] border border-[#E5E5E5] transition-colors"
            title="Import custom Apollo/LinkedIn export or CSV"
          >
            <Upload className="w-3.5 h-3.5 text-[#666]" />
            <span>Import CSV</span>
          </button>

          {/* Add Single Lead */}
          <button
            id="btn-add-lead"
            onClick={onOpenAddLead}
            className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#1A1A1A] bg-white hover:bg-[#F9F9F7] border border-[#E5E5E5] transition-colors"
            title="Add a single prospect lead"
          >
            <Plus className="w-3.5 h-3.5 text-[#666]" />
            <span>Add Lead</span>
          </button>

          {/* AI Batch Scoring Button */}
          <button
            id="btn-batch-ai-score"
            onClick={onBatchAIScore}
            disabled={isBatchScoring || totalLeadsCount === 0}
            className="flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-white bg-[#1A1A1A] hover:bg-[#333333] border border-[#1A1A1A] disabled:opacity-40 disabled:cursor-not-allowed transition-all"
          >
            {isBatchScoring ? (
              <>
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                <span className="font-mono text-[11px] uppercase tracking-wider">Scoring with Gemini...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-3.5 h-3.5 text-amber-200" />
                <span className="font-mono text-[11px] uppercase tracking-wider">
                  AI Score All {unscoredCount > 0 ? `(${unscoredCount})` : ''}
                </span>
              </>
            )}
          </button>

          {/* Export CSV */}
          <button
            id="btn-export-csv"
            onClick={onExportCSV}
            disabled={totalLeadsCount === 0}
            className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#1A1A1A] bg-white hover:bg-[#F9F9F7] border border-[#E5E5E5] disabled:opacity-40 transition-colors"
            title="Export ranked list with 'Why Fits' explanations to CSV"
          >
            <Download className="w-3.5 h-3.5 text-[#666]" />
            <span className="hidden sm:inline">Export</span>
          </button>

          {/* ICP Configuration */}
          <button
            id="btn-icp-settings"
            onClick={onOpenSettings}
            className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#1A1A1A] bg-white hover:bg-[#F9F9F7] border border-[#E5E5E5] transition-colors"
            title="Configure ICP Criteria &amp; Weights"
          >
            <Settings2 className="w-3.5 h-3.5 text-[#666]" />
            <span className="hidden sm:inline">ICP Criteria</span>
          </button>

          {/* How Scoring Works Explainer */}
          {onOpenHowScoringWorks && (
            <button
              id="btn-how-scoring-works"
              onClick={onOpenHowScoringWorks}
              className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#1A1A1A] bg-[#F0EEE6] hover:bg-[#E5E2D6] border border-[#DDD] transition-colors"
              title="Learn how the 5-factor weighted model and AI scoring work"
            >
              <HelpCircle className="w-3.5 h-3.5 text-[#1A1A1A]" />
              <span className="font-mono text-[11px] uppercase tracking-wider">How It Works</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
