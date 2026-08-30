import React, { useState } from 'react';
import { 
  Sparkles, 
  ExternalLink, 
  Copy, 
  Check, 
  ChevronRight, 
  Building2,
  Trash2,
  Linkedin,
  TrendingUp
} from 'lucide-react';
import { Lead, LeadTier } from '../types';
import { LinkedInHoverCard } from './LinkedInHoverCard';

interface LeadTableProps {
  leads: Lead[];
  onSelectLead: (lead: Lead) => void;
  onAIScoreLead: (lead: Lead) => void;
  onScrapeLinkedIn?: (lead: Lead) => void;
  onDeleteLead: (id: string) => void;
  scoringLeadId: string | null;
  scrapingLeadId?: string | null;
}

export const LeadTable: React.FC<LeadTableProps> = ({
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
            Tier 1 • Prime
          </span>
        );
      case 'Tier 2':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-mono uppercase tracking-wider font-semibold bg-white text-[#1A1A1A] border border-[#1A1A1A]">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-600"></span>
            Tier 2 • Strong
          </span>
        );
      case 'Tier 3':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-mono uppercase tracking-wider bg-[#F9F9F7] text-[#555] border border-[#E5E5E5]">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
            Tier 3 • Marginal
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

  if (leads.length === 0) {
    return (
      <div className="bg-white border border-[#E5E5E5] p-12 text-center">
        <Building2 className="w-8 h-8 text-[#999] mx-auto mb-3" />
        <h3 className="text-lg font-serif italic text-[#1A1A1A] mb-1">No Leads Found</h3>
        <p className="text-xs text-[#666] max-w-sm mx-auto">
          No prospects match your current search filters. Try clearing the filter criteria or import a new lead dataset.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white border border-[#E5E5E5] overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-[#E5E5E5] bg-[#FDFCFB] text-[#777] font-mono uppercase tracking-wider text-[10px]">
              <th className="py-3.5 px-4 w-12 text-center">#</th>
              <th className="py-3.5 px-4 min-w-[220px]">Company &amp; Buyer</th>
              <th className="py-3.5 px-4 min-w-[130px]">Headcount &amp; Sector</th>
              <th className="py-3.5 px-4 min-w-[160px]">HR Tech Stack &amp; Signals</th>
              <th className="py-3.5 px-4 w-32 text-center">ICP Index</th>
              <th className="py-3.5 px-4 min-w-[320px]">Why This Lead Fits (Rationale)</th>
              <th className="py-3.5 px-4 w-28 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5E5E5]">
            {leads.map((lead, index) => {
              const isCurrentlyScoring = scoringLeadId === lead.id;
              const isIdealSize = lead.employeeCount >= 50 && lead.employeeCount <= 600;

              return (
                <tr
                  key={lead.id}
                  onClick={() => onSelectLead(lead)}
                  className="group hover:bg-[#FDFCFB] cursor-pointer transition-colors"
                >
                  {/* Rank */}
                  <td className="py-4 px-4 text-center font-mono text-[#777]">
                    <span className="text-xs">{index + 1}</span>
                  </td>

                  {/* Company & Contact */}
                  <td className="py-4 px-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <LinkedInHoverCard
                          lead={lead}
                          onScrapeAndScore={onScrapeLinkedIn || onAIScoreLead}
                          isScoring={scrapingLeadId === lead.id || scoringLeadId === lead.id}
                        >
                          <span className="font-serif font-bold text-[#1A1A1A] text-base group-hover:text-black hover:underline cursor-pointer transition-colors flex items-center gap-1.5">
                            {lead.companyName}
                            <Linkedin className="w-3.5 h-3.5 text-[#0077B5] inline-block opacity-80 hover:opacity-100" />
                          </span>
                        </LinkedInHoverCard>
                        {lead.website && (
                          <a
                            href={lead.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="text-[#999] hover:text-[#1A1A1A]"
                            title="Visit website"
                          >
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                        {lead.isLinkedInEnriched && (
                          <span className="text-[9px] font-mono uppercase px-1.5 py-0.2 bg-[#0077B5] text-white">
                            LinkedIn Verified
                          </span>
                        )}
                        {lead.source && !lead.isLinkedInEnriched && (
                          <span className="text-[9px] uppercase font-mono px-1.5 py-0.2 bg-[#F9F9F7] text-[#666] border border-[#E5E5E5]">
                            {lead.source}
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2 text-[#666] text-[11px]">
                        <span className="text-[#1A1A1A] font-medium">{lead.contactName}</span>
                        <span>•</span>
                        <span className="text-[#666] truncate max-w-[150px]" title={lead.contactTitle}>
                          {lead.contactTitle}
                        </span>
                      </div>
                      {lead.city && lead.country && (
                        <div className="text-[10px] text-[#888] font-mono">
                          {lead.city}, {lead.country}
                        </div>
                      )}
                    </div>
                  </td>

                  {/* Size & Sector */}
                  <td className="py-4 px-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-1.5">
                        <span
                          className={`font-mono px-2 py-0.5 text-[11px] border ${
                            isIdealSize
                              ? 'bg-white text-[#1A1A1A] border-[#1A1A1A] font-semibold'
                              : 'bg-[#F9F9F7] text-[#666] border-[#E5E5E5]'
                          }`}
                          title={isIdealSize ? 'Ideal sweet spot size for Unthinkable HRMS' : `${lead.employeeCount} employees`}
                        >
                          {lead.employeeCount} emp
                        </span>
                        {isIdealSize && (
                          <span className="text-[9px] font-mono uppercase bg-[#1A1A1A] text-white px-1 py-0.2">
                            Sweet Spot
                          </span>
                        )}
                      </div>
                      <div className="text-[#1A1A1A] font-medium text-[11px]">
                        {lead.industry}
                      </div>
                      {lead.fundingStage && (
                        <div className="text-[10px] text-[#777] font-mono truncate">
                          {lead.fundingStage}
                        </div>
                      )}
                    </div>
                  </td>

                  {/* Tech Stack & Signals */}
                  <td className="py-4 px-4">
                    <div className="space-y-1.5 max-w-[200px]">
                      <div>
                        <span className="text-[9px] uppercase font-mono text-[#888] block mb-0.5">
                          Current Stack:
                        </span>
                        <span className="inline-block bg-[#F9F9F7] text-[#1A1A1A] border border-[#E5E5E5] px-2 py-0.5 text-[11px] truncate max-w-full font-mono">
                          {lead.currentHRStack || 'Unknown Stack'}
                        </span>
                      </div>
                      {lead.hiringSignal && (
                        <div className="text-[11px] text-[#775500] bg-[#FFFDF0] border border-[#F3ECC8] px-2 py-1 leading-snug">
                          <span className="line-clamp-2">{lead.hiringSignal}</span>
                        </div>
                      )}
                    </div>
                  </td>

                  {/* Score & Tier */}
                  <td className="py-4 px-4 text-center">
                    <div className="flex flex-col items-center gap-1.5">
                      <div className="flex items-baseline gap-1">
                        <span className="text-3xl font-serif italic font-light text-[#1A1A1A]">
                          {lead.finalScore}
                        </span>
                        <span className="text-[10px] font-mono text-[#999]">/100</span>
                      </div>
                      {getTierBadge(lead.tier)}
                      {lead.isLinkedInEnriched ? (
                        <span className="text-[9px] text-emerald-700 bg-emerald-50 px-1.5 py-0.2 border border-emerald-200 flex items-center gap-1 font-mono">
                          <TrendingUp className="w-2.5 h-2.5" /> +{lead.linkedInScoreBoost || 15} Boost
                        </span>
                      ) : lead.isAiScored ? (
                        <span className="text-[10px] text-[#1A1A1A] flex items-center gap-1 font-mono uppercase">
                          <Sparkles className="w-2.5 h-2.5 text-amber-500" /> AI Evaluated
                        </span>
                      ) : (
                        <span className="text-[10px] text-[#888] font-mono">Rule Score</span>
                      )}
                    </div>
                  </td>

                  {/* Why Fits (One-Line Explanation) */}
                  <td className="py-4 px-4">
                    <div className="space-y-2">
                      <div className="bg-[#FAF9F5] border border-[#EBE7DF] p-3 group-hover:border-[#DFD9CD] transition-colors relative">
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-[#2A2A2A] text-xs font-serif italic leading-relaxed">
                            "{lead.whyFits}"
                          </p>
                          <button
                            onClick={(e) => copyToClipboard(lead.whyFits, `why-${lead.id}`, e)}
                            className="text-[#888] hover:text-[#1A1A1A] p-1 border border-transparent hover:border-[#E5E5E5] bg-white flex-shrink-0 transition-colors"
                            title="Copy rationale"
                          >
                            {copiedId === `why-${lead.id}` ? (
                              <Check className="w-3.5 h-3.5 text-emerald-600" />
                            ) : (
                              <Copy className="w-3.5 h-3.5" />
                            )}
                          </button>
                        </div>
                      </div>

                      {lead.keyPainPoint && (
                        <div className="text-[11px] text-[#666] flex items-center gap-1.5">
                          <span className="text-[#888] font-mono text-[10px] uppercase">Core Pain:</span>
                          <span className="text-[#1A1A1A] truncate max-w-sm" title={lead.keyPainPoint}>
                            {lead.keyPainPoint}
                          </span>
                        </div>
                      )}
                    </div>
                  </td>

                  {/* Actions */}
                  <td className="py-4 px-4 text-right">
                    <div className="flex items-center justify-end gap-1.5" onClick={(e) => e.stopPropagation()}>
                      {/* LinkedIn Scrape & Boost button */}
                      {onScrapeLinkedIn && (
                        <button
                          onClick={() => onScrapeLinkedIn(lead)}
                          disabled={scrapingLeadId === lead.id}
                          className="p-1.5 text-[#0077B5] hover:bg-[#0077B5] hover:text-white bg-blue-50/50 border border-blue-200 transition-colors"
                          title="Scrape LinkedIn & Boost ICP Score"
                        >
                          {scrapingLeadId === lead.id ? (
                            <Sparkles className="w-3.5 h-3.5 animate-spin" />
                          ) : (
                            <Linkedin className="w-3.5 h-3.5" />
                          )}
                        </button>
                      )}

                      {/* AI Re-Score / Score button */}
                      <button
                        onClick={() => onAIScoreLead(lead)}
                        disabled={isCurrentlyScoring}
                        className="p-1.5 text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white bg-white border border-[#E5E5E5] transition-colors"
                        title={lead.isAiScored ? 'Re-score with Gemini AI' : 'Score with Gemini AI'}
                      >
                        {isCurrentlyScoring ? (
                          <Sparkles className="w-3.5 h-3.5 animate-spin" />
                        ) : (
                          <Sparkles className="w-3.5 h-3.5" />
                        )}
                      </button>

                      {/* Detail Drawer button */}
                      <button
                        onClick={() => onSelectLead(lead)}
                        className="p-1.5 text-[#555] hover:text-[#1A1A1A] bg-white hover:bg-[#F9F9F7] border border-[#E5E5E5] transition-colors"
                        title="View Full Scorecard & Cold Email Pitch"
                      >
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>

                      {/* Delete button */}
                      <button
                        onClick={() => onDeleteLead(lead.id)}
                        className="p-1.5 text-[#999] hover:text-rose-600 hover:bg-rose-50 border border-transparent transition-colors"
                        title="Remove Lead"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
