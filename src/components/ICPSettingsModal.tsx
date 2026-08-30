import React, { useState } from 'react';
import { X, RotateCcw, Check, Sparkles, Sliders } from 'lucide-react';
import { ICPConfig } from '../types';
import { defaultHRTechICP } from '../data/defaultICP';

interface ICPSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: ICPConfig;
  onSaveConfig: (newConfig: ICPConfig) => void;
}

export const ICPSettingsModal: React.FC<ICPSettingsModalProps> = ({
  isOpen,
  onClose,
  config,
  onSaveConfig,
}) => {
  const [form, setForm] = useState<ICPConfig>(config);
  const [newIndustry, setNewIndustry] = useState('');
  const [newSignal, setNewSignal] = useState('');

  React.useEffect(() => {
    setForm(config);
  }, [config]);

  if (!isOpen) return null;

  const handleAddIndustry = () => {
    if (newIndustry.trim() && !form.targetIndustries.includes(newIndustry.trim())) {
      setForm({
        ...form,
        targetIndustries: [...form.targetIndustries, newIndustry.trim()]
      });
      setNewIndustry('');
    }
  };

  const handleRemoveIndustry = (ind: string) => {
    setForm({
      ...form,
      targetIndustries: form.targetIndustries.filter(i => i !== ind)
    });
  };

  const handleAddSignal = () => {
    if (newSignal.trim() && !form.highValueSignals.includes(newSignal.trim())) {
      setForm({
        ...form,
        highValueSignals: [...form.highValueSignals, newSignal.trim()]
      });
      setNewSignal('');
    }
  };

  const handleRemoveSignal = (sig: string) => {
    setForm({
      ...form,
      highValueSignals: form.highValueSignals.filter(s => s !== sig)
    });
  };

  const handleResetToDefault = () => {
    setForm(defaultHRTechICP);
  };

  const handleSave = () => {
    onSaveConfig(form);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-[#FDFCFB] border border-[#E5E5E5] w-full max-w-2xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden animate-in fade-in duration-150">
        {/* Header */}
        <div className="p-5 border-b border-[#E5E5E5] bg-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-[#F9F9F7] border border-[#E5E5E5] text-[#1A1A1A]">
              <Sliders className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-xl font-serif italic text-[#1A1A1A]">ICP Qualification Criteria</h2>
              <p className="text-xs text-[#666]">
                Configure headcount thresholds, target verticals &amp; scoring weights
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

        {/* Form Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 text-xs">
          {/* Employee Count Boundaries */}
          <div className="bg-white border border-[#E5E5E5] p-5 space-y-3">
            <h3 className="font-mono text-[#777] uppercase tracking-wider text-[10px] font-semibold">
              Headcount Boundaries
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div>
                <label className="text-[#666] block mb-1 font-mono text-[11px]">Ideal Min (Sweet Spot)</label>
                <input
                  type="number"
                  value={form.idealMinEmployees}
                  onChange={(e) => setForm({ ...form, idealMinEmployees: parseInt(e.target.value) || 0 })}
                  className="w-full bg-[#FDFCFB] text-[#1A1A1A] p-2 border border-[#E5E5E5] focus:outline-none focus:border-[#1A1A1A] font-mono text-xs"
                />
              </div>
              <div>
                <label className="text-[#666] block mb-1 font-mono text-[11px]">Ideal Max (Sweet Spot)</label>
                <input
                  type="number"
                  value={form.idealMaxEmployees}
                  onChange={(e) => setForm({ ...form, idealMaxEmployees: parseInt(e.target.value) || 0 })}
                  className="w-full bg-[#FDFCFB] text-[#1A1A1A] p-2 border border-[#E5E5E5] focus:outline-none focus:border-[#1A1A1A] font-mono text-xs"
                />
              </div>
              <div>
                <label className="text-[#666] block mb-1 font-mono text-[11px]">Acceptable Min</label>
                <input
                  type="number"
                  value={form.acceptableMinEmployees}
                  onChange={(e) => setForm({ ...form, acceptableMinEmployees: parseInt(e.target.value) || 0 })}
                  className="w-full bg-[#FDFCFB] text-[#1A1A1A] p-2 border border-[#E5E5E5] focus:outline-none focus:border-[#1A1A1A] font-mono text-xs"
                />
              </div>
              <div>
                <label className="text-[#666] block mb-1 font-mono text-[11px]">Acceptable Max</label>
                <input
                  type="number"
                  value={form.acceptableMaxEmployees}
                  onChange={(e) => setForm({ ...form, acceptableMaxEmployees: parseInt(e.target.value) || 0 })}
                  className="w-full bg-[#FDFCFB] text-[#1A1A1A] p-2 border border-[#E5E5E5] focus:outline-none focus:border-[#1A1A1A] font-mono text-xs"
                />
              </div>
            </div>
            <p className="text-[11px] text-[#777] font-serif italic">
              Companies between {form.idealMinEmployees} and {form.idealMaxEmployees} employees receive maximum 100% size score.
            </p>
          </div>

          {/* Scoring Weights */}
          <div className="bg-white border border-[#E5E5E5] p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-mono text-[#777] uppercase tracking-wider text-[10px] font-semibold">
                Scoring Metric Weights (%)
              </h3>
              <span className="text-[11px] font-mono text-[#1A1A1A] font-semibold">
                Total:{' '}
                {form.weights.sizeWeight +
                  form.weights.industryWeight +
                  form.weights.hrSignalsWeight +
                  form.weights.growthWeight +
                  form.weights.titleWeight}
                %
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <div className="flex justify-between text-[#666] mb-1 font-mono text-[11px]">
                  <span>Size Fit Weight</span>
                  <span className="text-[#1A1A1A] font-bold">{form.weights.sizeWeight}%</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="50"
                  value={form.weights.sizeWeight}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      weights: { ...form.weights, sizeWeight: parseInt(e.target.value) }
                    })
                  }
                  className="w-full accent-[#1A1A1A]"
                />
              </div>

              <div>
                <div className="flex justify-between text-[#666] mb-1 font-mono text-[11px]">
                  <span>Industry Match Weight</span>
                  <span className="text-[#1A1A1A] font-bold">{form.weights.industryWeight}%</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="50"
                  value={form.weights.industryWeight}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      weights: { ...form.weights, industryWeight: parseInt(e.target.value) }
                    })
                  }
                  className="w-full accent-[#1A1A1A]"
                />
              </div>

              <div>
                <div className="flex justify-between text-[#666] mb-1 font-mono text-[11px]">
                  <span>HR Tech Friction / Signals</span>
                  <span className="text-[#1A1A1A] font-bold">{form.weights.hrSignalsWeight}%</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="50"
                  value={form.weights.hrSignalsWeight}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      weights: { ...form.weights, hrSignalsWeight: parseInt(e.target.value) }
                    })
                  }
                  className="w-full accent-[#1A1A1A]"
                />
              </div>

              <div>
                <div className="flex justify-between text-[#666] mb-1 font-mono text-[11px]">
                  <span>Hiring &amp; Growth Velocity</span>
                  <span className="text-[#1A1A1A] font-bold">{form.weights.growthWeight}%</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="30"
                  value={form.weights.growthWeight}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      weights: { ...form.weights, growthWeight: parseInt(e.target.value) }
                    })
                  }
                  className="w-full accent-[#1A1A1A]"
                />
              </div>
            </div>
          </div>

          {/* Target Industries */}
          <div className="bg-white border border-[#E5E5E5] p-5 space-y-3">
            <h3 className="font-mono text-[#777] uppercase tracking-wider text-[10px] font-semibold">
              Priority Target Verticals
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {form.targetIndustries.map((ind) => (
                <span
                  key={ind}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#F9F9F7] text-[#1A1A1A] border border-[#E5E5E5] text-xs font-mono"
                >
                  {ind}
                  <button
                    onClick={() => handleRemoveIndustry(ind)}
                    className="text-[#888] hover:text-[#A34444]"
                  >
                    &times;
                  </button>
                </span>
              ))}
            </div>

            <div className="flex gap-2 pt-1">
              <input
                type="text"
                placeholder="Add new industry (e.g. EdTech & Higher Ed)..."
                value={newIndustry}
                onChange={(e) => setNewIndustry(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddIndustry())}
                className="flex-1 bg-[#FDFCFB] text-[#1A1A1A] px-3 py-1.5 border border-[#E5E5E5] focus:outline-none focus:border-[#1A1A1A]"
              />
              <button
                onClick={handleAddIndustry}
                className="px-3 py-1.5 bg-[#1A1A1A] hover:bg-[#333] text-white text-xs font-mono uppercase tracking-wider transition-colors"
              >
                Add
              </button>
            </div>
          </div>

          {/* High Value Buying Signals */}
          <div className="bg-white border border-[#E5E5E5] p-5 space-y-3">
            <h3 className="font-mono text-[#777] uppercase tracking-wider text-[10px] font-semibold">
              High Value HR Tech Friction Signals
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {form.highValueSignals.map((sig) => (
                <span
                  key={sig}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#F9F9F7] text-[#1A1A1A] border border-[#E5E5E5] text-xs font-mono"
                >
                  {sig}
                  <button
                    onClick={() => handleRemoveSignal(sig)}
                    className="text-[#888] hover:text-[#A34444]"
                  >
                    &times;
                  </button>
                </span>
              ))}
            </div>

            <div className="flex gap-2 pt-1">
              <input
                type="text"
                placeholder="Add new high-value signal..."
                value={newSignal}
                onChange={(e) => setNewSignal(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddSignal())}
                className="flex-1 bg-[#FDFCFB] text-[#1A1A1A] px-3 py-1.5 border border-[#E5E5E5] focus:outline-none focus:border-[#1A1A1A]"
              />
              <button
                onClick={handleAddSignal}
                className="px-3 py-1.5 bg-[#1A1A1A] hover:bg-[#333] text-white text-xs font-mono uppercase tracking-wider transition-colors"
              >
                Add
              </button>
            </div>
          </div>

          {/* Custom LLM Prompt Guidance */}
          <div className="bg-white border border-[#E5E5E5] p-5 space-y-2">
            <h3 className="font-mono text-[#777] uppercase tracking-wider text-[10px] font-semibold flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              Gemini AI Scoring Prompt Custom Guidance
            </h3>
            <textarea
              rows={3}
              value={form.customPromptInstructions || ''}
              onChange={(e) => setForm({ ...form, customPromptInstructions: e.target.value })}
              placeholder="e.g. Focus on companies transitioning from payroll excel sheets to automated statutory compliance..."
              className="w-full bg-[#FDFCFB] text-[#1A1A1A] p-2.5 border border-[#E5E5E5] focus:outline-none focus:border-[#1A1A1A]"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-[#E5E5E5] bg-white flex items-center justify-between gap-3">
          <button
            onClick={handleResetToDefault}
            className="flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[#666] hover:text-[#1A1A1A] px-3 py-2 border border-[#E5E5E5] bg-white hover:bg-[#F9F9F7] transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Defaults
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 text-xs font-mono uppercase tracking-wider text-[#666] hover:text-[#1A1A1A] border border-[#E5E5E5] bg-white hover:bg-[#F9F9F7] transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="flex items-center gap-1.5 px-4 py-2 text-xs font-mono uppercase tracking-wider text-white bg-[#1A1A1A] hover:bg-[#333] transition-colors"
            >
              <Check className="w-3.5 h-3.5" />
              Save &amp; Re-calculate
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
