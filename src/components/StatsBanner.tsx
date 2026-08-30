import React from 'react';
import { Target, Users, CheckCircle2, AlertTriangle, Sparkles, TrendingUp } from 'lucide-react';
import { Lead } from '../types';

interface StatsBannerProps {
  leads: Lead[];
  onFilterTier: (tier: string) => void;
  activeTier: string;
}

export const StatsBanner: React.FC<StatsBannerProps> = ({
  leads,
  onFilterTier,
  activeTier
}) => {
  const total = leads.length;
  const tier1Count = leads.filter(l => l.tier === 'Tier 1').length;
  const tier2Count = leads.filter(l => l.tier === 'Tier 2').length;
  const tier3Count = leads.filter(l => l.tier === 'Tier 3').length;
  const disqualifiedCount = leads.filter(l => l.tier === 'Disqualified').length;
  
  const aiScoredCount = leads.filter(l => l.isAiScored).length;
  const avgScore = total > 0 
    ? Math.round(leads.reduce((acc, l) => acc + l.finalScore, 0) / total) 
    : 0;

  const tier1Pct = total > 0 ? Math.round((tier1Count / total) * 100) : 0;
  const tier2Pct = total > 0 ? Math.round((tier2Count / total) * 100) : 0;
  const tier3Pct = total > 0 ? Math.round((tier3Count / total) * 100) : 0;
  const disqPct = total > 0 ? Math.round((disqualifiedCount / total) * 100) : 0;

  return (
    <div className="bg-white border border-[#E5E5E5] p-5 sm:p-6 mb-6">
      {/* Metric Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
        {/* Tier 1 Prime ICP */}
        <button
          onClick={() => onFilterTier(activeTier === 'Tier 1' ? 'All' : 'Tier 1')}
          className={`text-left p-4 border transition-all ${
            activeTier === 'Tier 1' 
              ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]' 
              : 'bg-[#FDFCFB] text-[#1A1A1A] border-[#E5E5E5] hover:border-[#1A1A1A]'
          }`}
        >
          <div className="flex items-center justify-between mb-2">
            <span className={`text-[10px] uppercase font-mono tracking-wider font-semibold ${
              activeTier === 'Tier 1' ? 'text-emerald-300' : 'text-[#1A1A1A]'
            }`}>
              Tier 1 • Prime ICP
            </span>
            <span className={`text-[10px] font-mono px-1.5 py-0.5 border ${
              activeTier === 'Tier 1' 
                ? 'border-emerald-400 text-emerald-300' 
                : 'border-[#1A1A1A] text-[#1A1A1A]'
            }`}>
              80-100
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-serif italic font-light">{tier1Count}</span>
            <span className={`text-xs font-mono ${activeTier === 'Tier 1' ? 'text-slate-300' : 'text-[#777]'}`}>
              ({tier1Pct}%)
            </span>
          </div>
          <p className={`text-[11px] mt-1.5 leading-snug ${
            activeTier === 'Tier 1' ? 'text-slate-300' : 'text-[#666]'
          }`}>
            High priority outreach for target ICP
          </p>
        </button>

        {/* Tier 2 Strong Prospects */}
        <button
          onClick={() => onFilterTier(activeTier === 'Tier 2' ? 'All' : 'Tier 2')}
          className={`text-left p-4 border transition-all ${
            activeTier === 'Tier 2' 
              ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]' 
              : 'bg-[#FDFCFB] text-[#1A1A1A] border-[#E5E5E5] hover:border-[#1A1A1A]'
          }`}
        >
          <div className="flex items-center justify-between mb-2">
            <span className={`text-[10px] uppercase font-mono tracking-wider font-semibold ${
              activeTier === 'Tier 2' ? 'text-cyan-300' : 'text-[#1A1A1A]'
            }`}>
              Tier 2 • Strong Fit
            </span>
            <span className={`text-[10px] font-mono px-1.5 py-0.5 border ${
              activeTier === 'Tier 2' 
                ? 'border-cyan-400 text-cyan-300' 
                : 'border-[#1A1A1A] text-[#1A1A1A]'
            }`}>
              60-79
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-serif italic font-light">{tier2Count}</span>
            <span className={`text-xs font-mono ${activeTier === 'Tier 2' ? 'text-slate-300' : 'text-[#777]'}`}>
              ({tier2Pct}%)
            </span>
          </div>
          <p className={`text-[11px] mt-1.5 leading-snug ${
            activeTier === 'Tier 2' ? 'text-slate-300' : 'text-[#666]'
          }`}>
            High potential; investigate contract lifecycle
          </p>
        </button>

        {/* Average Quality & Batch Fit */}
        <div className="p-4 bg-[#FDFCFB] border border-[#E5E5E5]">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] uppercase font-mono tracking-wider font-semibold text-[#1A1A1A]">
              Avg ICP Index
            </span>
            <span className="text-[10px] font-mono px-1.5 py-0.5 border border-[#E5E5E5] text-[#777]">
              Total Cohort
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-serif italic font-light text-[#1A1A1A]">{avgScore}</span>
            <span className="text-xs font-mono text-[#777]">/ 100 max</span>
          </div>
          <p className="text-[11px] text-[#666] mt-1.5 leading-snug">
            Weighted across headcount, tech stack &amp; buyer title
          </p>
        </div>

        {/* AI Scoring Penetration */}
        <div className="p-4 bg-[#FDFCFB] border border-[#E5E5E5]">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] uppercase font-mono tracking-wider font-semibold text-[#1A1A1A] flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-[#1A1A1A]" />
              AI Enriched
            </span>
            <span className="text-[10px] font-mono px-1.5 py-0.5 bg-[#1A1A1A] text-white">
              Gemini 3.7
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-serif italic font-light text-[#1A1A1A]">{aiScoredCount}</span>
            <span className="text-xs font-mono text-[#777]">/ {total} analyzed</span>
          </div>
          <p className="text-[11px] text-[#666] mt-1.5 leading-snug">
            {aiScoredCount === total 
              ? 'Complete batch scored with fit rationales' 
              : `${total - aiScoredCount} leads awaiting AI analysis`}
          </p>
        </div>
      </div>

      {/* Visual Tier Proportion Bar */}
      <div className="pt-3 border-t border-[#E5E5E5] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#666]">
        <div className="flex items-center gap-2.5">
          <span className="text-[10px] font-mono uppercase tracking-wider text-[#1A1A1A] font-semibold">Cohort Distribution:</span>
          <div className="w-48 sm:w-64 h-2 bg-[#F0EFEB] overflow-hidden flex border border-[#E5E5E5]">
            <div 
              style={{ width: `${tier1Pct}%` }} 
              className="bg-[#1A1A1A] h-full transition-all" 
              title={`Tier 1: ${tier1Count} (${tier1Pct}%)`} 
            />
            <div 
              style={{ width: `${tier2Pct}%` }} 
              className="bg-[#666666] h-full transition-all" 
              title={`Tier 2: ${tier2Count} (${tier2Pct}%)`} 
            />
            <div 
              style={{ width: `${tier3Pct}%` }} 
              className="bg-[#AAAAAA] h-full transition-all" 
              title={`Tier 3: ${tier3Count} (${tier3Pct}%)`} 
            />
            <div 
              style={{ width: `${disqPct}%` }} 
              className="bg-[#E08D8D] h-full transition-all" 
              title={`Disqualified: ${disqualifiedCount} (${disqPct}%)`} 
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-[10px] font-mono uppercase tracking-wider">
          <span className="flex items-center gap-1.5 text-[#1A1A1A]">
            <span className="w-2 h-2 bg-[#1A1A1A]"></span>
            Tier 1: {tier1Count}
          </span>
          <span className="flex items-center gap-1.5 text-[#555]">
            <span className="w-2 h-2 bg-[#666666]"></span>
            Tier 2: {tier2Count}
          </span>
          <span className="flex items-center gap-1.5 text-[#777]">
            <span className="w-2 h-2 bg-[#AAAAAA]"></span>
            Tier 3: {tier3Count}
          </span>
          <span className="flex items-center gap-1.5 text-[#A34444]">
            <span className="w-2 h-2 bg-[#E08D8D]"></span>
            Disq: {disqualifiedCount}
          </span>
        </div>
      </div>
    </div>
  );
};
