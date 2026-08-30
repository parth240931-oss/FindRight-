import React, { useState } from 'react';
import { 
  Sparkles, 
  ExternalLink, 
  Copy, 
  Check, 
  ArrowRight,
  Linkedin,
  TrendingUp
} from 'lucide-react';
import { Lead, LeadTier } from '../types';
import { LinkedInHoverCard } from './LinkedInHoverCard';

interface LeadCardViewProps {
  leads: Lead[];
  onSelectLead: (lead: Lead) => void;
  onAIScoreLead: (lead: Lead) => void;
  onScrapeLinkedIn?: (lead: Lead) => void;
  onDeleteLead: (id: string) => void;
  scoringLeadId: string | null;
  scrapingLeadId?: string | null;
}

export const LeadCardView: React.FC<LeadCardViewProps> = ({
  leads,
  onSelectLead,
  onAIScoreLead,
  onScrapeLinkedIn,
  onDeleteLead,
  scoringLeadId,
  scrapingLeadId,
}) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const copyToClipboard = (text: string, id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const getTierBadge = (tier: LeadTier) => {
    switch (tier) {
      case 'Tier 1':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-mono uppercase tracking-wider font-semibold bg-[#1A1A1A] text-white">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
            Tier 1 Prime
          </span>
        );
      case 'Tier 2':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-mono uppercase tracking-wider font-semibold bg-white text-[#1A1A1A] border border-[#1A1A1A]">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-600"></span>
            Tier 2 Strong
          </span>
        );
      case 'Tier 3':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-mono uppercase tracking-wider bg-[#F9F9F7] text-[#555] border border-[#E5E5E5]">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
            Tier 3 Marginal
          </span>
        );
      case 'Disqualified':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-mono uppercase tracking-wider bg-[#FFF5F5] text-[#A34444] border border-[#F0D5D5]">
            Disqualified
          </span>
        );
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      {leads.map((lead, index) => {
        const isCurrentlyScoring = scoringLeadId === lead.id;
        const isCurrentlyScraping = scrapingLeadId === lead.id;
        const isIdealSize = lead.employeeCount >= 50 && lead.employeeCount <= 600;

        return (
          <div
            key={lead.id}
            onClick={() => onSelectLead(lead)}
            className="group bg-white border border-[#E5E5E5] hover:border-[#1A1A1A] p-5 flex flex-col justify-between transition-all cursor-pointer"
          >
            <div>
              {/* Header: Rank, Tier Badge & Score Dial */}
              <div className="flex items-start justify-between gap-2 mb-3">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs text-[#777]">
                    #{index + 1}
                  </span>
                  {getTierBadge(lead.tier)}
                </div>

                <div className="flex flex-col items-end">
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-serif italic font-light text-[#1A1A1A]">
                      {lead.finalScore}
                    </span>
                    <span className="text-[9px] font-mono text-[#999]">/100</span>
                  </div>
                  {lead.isLinkedInEnriched && (
                    <span className="text-[9px] font-mono text-emerald-700 flex items-center gap-0.5">
                      <TrendingUp className="w-2.5 h-2.5" /> +{lead.linkedInScoreBoost || 15} Boost
                    </span>
                  )}
                </div>
              </div>

              {/* Company Info */}
              <div className="mb-3">
                <div className="flex items-center gap-2">
                  <LinkedInHoverCard
                    lead={lead}
                    onScrapeAndScore={onScrapeLinkedIn || onAIScoreLead}
                    isScoring={isCurrentlyScraping || isCurrentlyScoring}
                  >
                    <h3 className="text-lg font-serif font-bold text-[#1A1A1A] group-hover:text-black hover:underline transition-colors truncate flex items-center gap-1.5">
                      {lead.companyName}
                      <Linkedin className="w-3.5 h-3.5 text-[#0077B5] opacity-80" />
                    </h3>
                  </LinkedInHoverCard>
                  {lead.website && (
                    <a
                      href={lead.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="text-[#999] hover:text-[#1A1A1A]"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                  {lead.isLinkedInEnriched && (
                    <span className="text-[9px] font-mono uppercase px-1.5 py-0.2 bg-[#0077B5] text-white">
                      Verified
                    </span>
                  )}
                </div>

                <div className="text-xs text-[#666] mt-0.5 flex items-center gap-1.5 flex-wrap">
                  <span className="text-[#1A1A1A] font-medium">{lead.contactName}</span>
                  <span>•</span>
                  <span className="truncate">{lead.contactTitle}</span>
                </div>
              </div>

              {/* Badges: Size, Industry, Current Stack */}
              <div className="flex flex-wrap items-center gap-1.5 mb-3 text-xs">
                <span
                  className={`px-2 py-0.5 text-[11px] font-mono border ${
                    isIdealSize
                      ? 'bg-white text-[#1A1A1A] border-[#1A1A1A] font-semibold'
                      : 'bg-[#F9F9F7] text-[#666] border-[#E5E5E5]'
                  }`}
                >
                  {lead.employeeCount} Employees
                </span>
                <span className="px-2 py-0.5 text-[11px] font-medium bg-[#F9F9F7] text-[#555] border border-[#E5E5E5]">
                  {lead.industry}
                </span>
              </div>

              {/* Tech Stack */}
              <div className="bg-[#FDFCFB] p-2.5 border border-[#E5E5E5] mb-3 text-xs space-y-1">
                <div className="flex items-center justify-between text-[9px] text-[#777] uppercase font-mono">
                  <span>Current HR Stack:</span>
                  <span>{lead.hrTechMaturity}</span>
                </div>
                <div className="text-[#1A1A1A] font-mono text-[11px] truncate">
                  {lead.currentHRStack}
                </div>
              </div>

              {/* Why Fits One-Liner Box */}
              <div className="bg-[#FAF9F5] border border-[#EBE7DF] p-3 mb-3">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[9px] font-mono uppercase tracking-wider text-[#777] flex items-center gap-1">
                    <Sparkles className="w-2.5 h-2.5 text-amber-600" /> ICP Fit Rationale:
                  </span>
                  <button
                    onClick={(e) => copyToClipboard(lead.whyFits, `why-card-${lead.id}`, e)}
                    className="text-[#888] hover:text-[#1A1A1A] p-0.5"
                    title="Copy rationale"
                  >
                    {copiedId === `why-card-${lead.id}` ? (
                      <Check className="w-3 h-3 text-emerald-600" />
                    ) : (
                      <Copy className="w-3 h-3" />
                    )}
                  </button>
                </div>
                <p className="text-xs text-[#2A2A2A] font-serif italic leading-relaxed">
                  "{lead.whyFits}"
                </p>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="pt-3 border-t border-[#E5E5E5] flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                {onScrapeLinkedIn && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onScrapeLinkedIn(lead);
                    }}
                    disabled={isCurrentlyScraping}
                    className="p-1.5 text-[#0077B5] bg-blue-50/50 hover:bg-[#0077B5] hover:text-white border border-blue-200 transition-colors"
                    title="Scrape LinkedIn & Boost ICP Score"
                  >
                    <Linkedin className={`w-3 h-3 ${isCurrentlyScraping ? 'animate-spin' : ''}`} />
                  </button>
                )}

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onAIScoreLead(lead);
                  }}
                  disabled={isCurrentlyScoring}
                  className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-mono uppercase tracking-wider text-[#1A1A1A] bg-white hover:bg-[#1A1A1A] hover:text-white border border-[#E5E5E5] transition-colors"
                >
                  <Sparkles className={`w-3 h-3 ${isCurrentlyScoring ? 'animate-spin' : ''}`} />
                  <span>{lead.isAiScored ? 'Re-Score' : 'AI Score'}</span>
                </button>
              </div>

              <button
                onClick={() => onSelectLead(lead)}
                className="flex items-center gap-1 text-xs font-mono uppercase tracking-wider text-[#666] group-hover:text-[#1A1A1A] hover:underline"
              >
                <span>Full Pitch</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

