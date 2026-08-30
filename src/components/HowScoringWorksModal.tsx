import React from 'react';
import { 
  X, 
  HelpCircle, 
  Sliders, 
  Cpu, 
  TrendingUp, 
  CheckCircle2, 
  AlertTriangle, 
  Database, 
  ShieldCheck,
  Building2,
  Users,
  Briefcase,
  Layers,
  Sparkles,
  Linkedin
} from 'lucide-react';

interface HowScoringWorksModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenSettings?: () => void;
}

export const HowScoringWorksModal: React.FC<HowScoringWorksModalProps> = ({
  isOpen,
  onClose,
  onOpenSettings,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 flex items-center justify-center p-4">
      <div className="bg-[#FAF9F5] border border-[#E5E5E5] w-full max-w-3xl max-h-[90vh] flex flex-col shadow-2xl">
        {/* Header */}
        <div className="p-6 border-b border-[#E5E5E5] flex items-center justify-between bg-white">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-[#1A1A1A] text-white flex items-center justify-center">
              <HelpCircle className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-serif font-bold text-[#1A1A1A]">How ICP Scoring Works</h2>
                <span className="text-[10px] font-mono uppercase tracking-widest px-2 py-0.5 bg-[#F0EEE6] border border-[#DDD] text-[#555]">
                  5-Factor Model
                </span>
              </div>
              <p className="text-xs text-[#666] mt-0.5">
                Deterministic rules you can defend to sales leadership + Gemini AI for nuance
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-[#888] hover:text-[#1A1A1A] hover:bg-[#F0EEE6] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-6 overflow-y-auto space-y-6 text-sm text-[#2A2A2A]">
          
          {/* Executive Overview */}
          <div className="bg-white border border-[#E5E5E5] p-4 space-y-2">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#1A1A1A] font-bold">
              <Sparkles className="w-4 h-4 text-amber-600" />
              Core Scoring Methodology
            </div>
            <p className="text-xs text-[#555] leading-relaxed font-serif">
              Rather than superficial keyword matching or black-box LLM guessing, <strong>Find Right ICP</strong> uses a 
              <strong> dual-mode qualification architecture</strong>. First, a deterministic 5-factor rules engine calculates an 
              auditable, defensible baseline score (0–100). Then, an optional <strong>Gemini 3.7 Flash</strong> reasoning layer inspects 
              unstructured recruiter notes, live LinkedIn hiring velocity, and HR stack friction to surface bespoke one-line 
              fit rationales and cold outreach hooks.
            </p>
          </div>

          {/* 5-Factor Weighted Model */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-mono text-xs uppercase tracking-wider text-[#1A1A1A] font-bold flex items-center gap-2">
                <Sliders className="w-3.5 h-3.5 text-[#1A1A1A]" />
                The 5-Factor Weighted Criteria
              </h3>
              {onOpenSettings && (
                <button
                  onClick={() => {
                    onClose();
                    onOpenSettings();
                  }}
                  className="text-xs text-[#0077B5] hover:underline font-mono uppercase tracking-wider flex items-center gap-1"
                >
                  <span>Tune Weights in ICP Settings &rarr;</span>
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Factor 1: Size */}
              <div className="bg-white border border-[#E5E5E5] p-3.5 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-[#1A1A1A] flex items-center gap-1.5">
                    <Building2 className="w-3.5 h-3.5 text-[#555]" />
                    1. Company Size (25%)
                  </span>
                  <span className="text-[10px] font-mono px-1.5 py-0.5 bg-emerald-50 text-emerald-800 border border-emerald-200">
                    50–600 Sweet Spot
                  </span>
                </div>
                <p className="text-xs text-[#666] leading-snug">
                  100% score for sweet-spot mid-market (50–600 emp). Graded partial scores for 25–50 and 600–2,500. Sub-25 and enterprise (&gt;2,500) are heavily penalized.
                </p>
              </div>

              {/* Factor 2: Industry */}
              <div className="bg-white border border-[#E5E5E5] p-3.5 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-[#1A1A1A] flex items-center gap-1.5">
                    <Briefcase className="w-3.5 h-3.5 text-[#555]" />
                    2. Industry Verticals (25%)
                  </span>
                  <span className="text-[10px] font-mono px-1.5 py-0.5 bg-blue-50 text-blue-800 border border-blue-200">
                    Target Sectors
                  </span>
                </div>
                <p className="text-xs text-[#666] leading-snug">
                  High-fit sectors like IT Services, SaaS, FinTech, E-commerce, Logistics & Healthcare receive full points; non-target sectors receive baseline scores.
                </p>
              </div>

              {/* Factor 3: HR Tech Maturity */}
              <div className="bg-white border border-[#E5E5E5] p-3.5 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-[#1A1A1A] flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5 text-[#555]" />
                    3. HR Stack Friction (30%)
                  </span>
                  <span className="text-[10px] font-mono px-1.5 py-0.5 bg-amber-50 text-amber-800 border border-amber-200">
                    Highest Weight
                  </span>
                </div>
                <p className="text-xs text-[#666] leading-snug">
                  Spreadsheets/Excel and disconnected tools score highest (100%) due to acute buying pain. Modern HRMS (Workday) scores low due to contract lock-in.
                </p>
              </div>

              {/* Factor 4: Growth Velocity */}
              <div className="bg-white border border-[#E5E5E5] p-3.5 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-[#1A1A1A] flex items-center gap-1.5">
                    <TrendingUp className="w-3.5 h-3.5 text-[#555]" />
                    4. Hiring Triggers (10%)
                  </span>
                  <span className="text-[10px] font-mono px-1.5 py-0.5 bg-purple-50 text-purple-800 border border-purple-200">
                    Buying Intent
                  </span>
                </div>
                <p className="text-xs text-[#666] leading-snug">
                  Detects active hiring of People Ops, multi-branch office rollouts, or recent funding rounds signaling headcount expansion and HR capacity bottlenecks.
                </p>
              </div>

              {/* Factor 5: Role Match */}
              <div className="bg-white border border-[#E5E5E5] p-3.5 space-y-1.5 sm:col-span-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-[#1A1A1A] flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-[#555]" />
                    5. Decision Maker Persona (10%)
                  </span>
                  <span className="text-[10px] font-mono px-1.5 py-0.5 bg-slate-100 text-slate-800 border border-slate-300">
                    CHRO / VP People / COO
                  </span>
                </div>
                <p className="text-xs text-[#666] leading-snug">
                  Awards 100% for primary economic buyers (CHRO, VP Human Resources, Head of People & Culture) and key operations leaders (COO, Founder).
                </p>
              </div>
            </div>
          </div>

          {/* Tier Definitions */}
          <div className="space-y-3">
            <h3 className="font-mono text-xs uppercase tracking-wider text-[#1A1A1A] font-bold">
              Account Qualification Tiers
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 text-xs">
              <div className="bg-white border-2 border-emerald-600 p-3">
                <div className="font-mono font-bold text-emerald-800 uppercase flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Tier 1 (80–100)
                </div>
                <p className="text-[11px] text-[#555] mt-1">
                  <strong>Prime Target:</strong> Sweet-spot size, acute spreadsheet/payroll friction. Send immediate outbound email.
                </p>
              </div>

              <div className="bg-white border border-blue-400 p-3">
                <div className="font-mono font-bold text-blue-800 uppercase">
                  Tier 2 (60–79)
                </div>
                <p className="text-[11px] text-[#555] mt-1">
                  <strong>Strong Fit:</strong> Valid prospect with minor scale or timing caveats. Secondary sequence priority.
                </p>
              </div>

              <div className="bg-white border border-amber-400 p-3">
                <div className="font-mono font-bold text-amber-800 uppercase">
                  Tier 3 (40–59)
                </div>
                <p className="text-[11px] text-[#555] mt-1">
                  <strong>Marginal:</strong> Low urgency, non-target vertical, or existing tooling in place. Long-term nurture.
                </p>
              </div>

              <div className="bg-white border border-rose-400 p-3">
                <div className="font-mono font-bold text-rose-800 uppercase flex items-center gap-1">
                  <AlertTriangle className="w-3.5 h-3.5" /> Disqualified
                </div>
                <p className="text-[11px] text-[#555] mt-1">
                  <strong>Incompatible:</strong> Micro team (&lt;15 emp) or locked in multi-year enterprise contracts.
                </p>
              </div>
            </div>
          </div>

          {/* LinkedIn Intelligence & Gemini AI Layer */}
          <div className="bg-[#FAF9F5] border border-[#0077B5]/30 p-4 space-y-2">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#0077B5] font-bold">
              <Linkedin className="w-4 h-4" />
              Live LinkedIn Intelligence &amp; AI Nuance Booster
            </div>
            <p className="text-xs text-[#444] leading-relaxed">
              When you click <strong>"Scrape LinkedIn &amp; Boost"</strong> or <strong>"AI Score"</strong>, Gemini 3.7 Flash extracts live hiring velocity, 6-month growth rates, and active job postings (e.g. <em>"Urgent: Payroll &amp; Statutory Compliance Lead"</em>) to calculate a dynamic intent boost (up to +20 points) and generate a tailored cold outreach opening hook.
            </p>
          </div>

          {/* Local Persistence & Privacy Guarantee */}
          <div className="bg-white border border-[#E5E5E5] p-3.5 flex items-start gap-3 text-xs text-[#555]">
            <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-[#1A1A1A] block font-mono text-[11px] uppercase tracking-wider">
                Local-Only Browser Storage Note
              </span>
              <p className="mt-0.5 text-[11px] leading-relaxed">
                For interactive demo performance and data privacy, all ICP criteria configurations, custom presets, and lead notes are stored directly in your browser session (<code className="bg-[#F0EEE6] px-1 py-0.5 text-[#333]">localStorage</code>). No customer data is written to any external database.
              </p>
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="p-4 border-t border-[#E5E5E5] bg-white flex items-center justify-between">
          <span className="text-[11px] font-mono text-[#888]">
            Find Right ICP • LeadFit Scoring Framework v2.4
          </span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-[#1A1A1A] hover:bg-[#333] text-white text-xs font-mono uppercase tracking-wider transition-colors"
          >
            Got It
          </button>
        </div>
      </div>
    </div>
  );
};
