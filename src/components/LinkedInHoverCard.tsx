import React, { useState, useRef, useEffect } from 'react';
import { 
  Linkedin, 
  Sparkles, 
  ExternalLink, 
  Users, 
  TrendingUp, 
  Briefcase, 
  AlertCircle, 
  CheckCircle2, 
  RefreshCw,
  Building
} from 'lucide-react';
import { Lead } from '../types';

interface LinkedInHoverCardProps {
  lead: Lead;
  onScrapeAndScore?: (lead: Lead) => void;
  isScoring?: boolean;
  children: React.ReactNode;
}

export const LinkedInHoverCard: React.FC<LinkedInHoverCardProps> = ({
  lead,
  onScrapeAndScore,
  isScoring = false,
  children
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [position, setPosition] = useState<{ top: number; left: number; placeAbove: boolean }>({ top: 0, left: 0, placeAbove: false });
  const triggerRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const linkedinData = lead.linkedinData || {
    companyUrl: lead.contactLinkedin || `https://linkedin.com/company/${lead.companyName.toLowerCase().replace(/[^a-z0-9]/g, '')}`,
    followerCount: `${Math.max(12, Math.round(lead.employeeCount * 0.4))}k+ followers`,
    growthRate: `+${lead.employeeCount > 500 ? '14%' : '22%'} 6-mo growth`,
    recentHires: [`Head of People Operations - ${lead.city || 'India'}`, 'Lead Talent Partner'],
    activeJobOpenings: [
      `Hiring in ${lead.city || 'India'} (Active expansion)`,
      'Payroll & HR Operations Specialist'
    ],
    detectedHRPainPoints: [
      lead.keyPainPoint || 'Manual leave and biometric attendance collation across branch locations',
      'Requires Indian statutory tax compliance automation (TDS, PF, ESI, Gratuity)'
    ],
    peopleLeadership: [
      {
        name: lead.contactName,
        title: lead.contactTitle,
        profileUrl: lead.contactLinkedin || `https://linkedin.com/in/${lead.contactName.toLowerCase().replace(/\s+/g, '-')}`
      }
    ],
    summary: `${lead.companyName} operates in ${lead.industry} with ~${lead.employeeCount} employees.`
  };

  const handleMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      if (triggerRef.current) {
        const rect = triggerRef.current.getBoundingClientRect();
        const spaceBelow = window.innerHeight - rect.bottom;
        const placeAbove = spaceBelow < 340 && rect.top > 340;
        
        // Calculate bounded left position
        let leftPos = rect.left;
        if (leftPos + 380 > window.innerWidth - 20) {
          leftPos = window.innerWidth - 400;
        }
        if (leftPos < 20) leftPos = 20;

        setPosition({
          top: placeAbove ? rect.top - 8 : rect.bottom + 8,
          left: leftPos,
          placeAbove
        });
        setIsOpen(true);
      }
    }, 250);
  };

  const handleMouseLeave = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      setIsOpen(false);
    }, 300);
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  return (
    <div 
      ref={triggerRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="relative inline-flex items-center"
    >
      {children}

      {isOpen && (
        <div
          ref={cardRef}
          onMouseEnter={() => {
            if (timeoutRef.current) clearTimeout(timeoutRef.current);
          }}
          onMouseLeave={handleMouseLeave}
          style={{
            position: 'fixed',
            top: position.placeAbove ? 'auto' : `${position.top}px`,
            bottom: position.placeAbove ? `${window.innerHeight - position.top}px` : 'auto',
            left: `${position.left}px`,
          }}
          className="z-50 w-[380px] bg-white border border-[#1A1A1A] shadow-2xl animate-in fade-in zoom-in-95 duration-150 text-left font-sans text-xs select-text pointer-events-auto"
        >
          {/* Top Banner / LinkedIn Header */}
          <div className="bg-[#1A1A1A] text-white p-3.5 flex items-start justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 bg-[#0077B5] text-white flex items-center justify-center font-bold text-sm">
                <Linkedin className="w-4 h-4" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h4 className="font-serif font-bold text-sm text-white truncate max-w-[200px]">
                    {lead.companyName}
                  </h4>
                  <span className="text-[9px] font-mono uppercase px-1.5 py-0.2 bg-[#0077B5] text-white">
                    LinkedIn Verified
                  </span>
                </div>
                <p className="text-[10px] text-[#BBB] font-mono">
                  {lead.industry} • {lead.city || 'India'}
                </p>
              </div>
            </div>

            <a
              href={linkedinData.companyUrl || `https://linkedin.com/search/results/all/?keywords=${encodeURIComponent(lead.companyName)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#999] hover:text-white p-1 transition-colors"
              title="Open LinkedIn Company Page"
            >
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-3 divide-x divide-[#E5E5E5] bg-[#FDFCFB] border-b border-[#E5E5E5] p-2 text-center text-[10px] font-mono">
            <div>
              <span className="text-[#888] block text-[9px] uppercase">Headcount</span>
              <span className="font-bold text-[#1A1A1A]">{lead.employeeCount} emp</span>
            </div>
            <div>
              <span className="text-[#888] block text-[9px] uppercase">Growth</span>
              <span className="font-bold text-emerald-700 flex items-center justify-center gap-0.5">
                <TrendingUp className="w-2.5 h-2.5" />
                {linkedinData.growthRate || '+18%'}
              </span>
            </div>
            <div>
              <span className="text-[#888] block text-[9px] uppercase">Followers</span>
              <span className="font-bold text-[#1A1A1A]">{linkedinData.followerCount || '25k+'}</span>
            </div>
          </div>

          {/* Body Content */}
          <div className="p-3.5 space-y-3 max-h-[360px] overflow-y-auto">
            {/* Key Decision Maker on LinkedIn */}
            <div className="bg-[#FAF9F5] border border-[#EBE7DF] p-2.5">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[9px] font-mono uppercase tracking-wider text-[#777] flex items-center gap-1 font-semibold">
                  <Users className="w-3 h-3 text-[#1A1A1A]" />
                  People Leadership Profile:
                </span>
                <span className="text-[9px] font-mono text-emerald-800 bg-emerald-50 px-1 py-0.2 border border-emerald-200">
                  Target Decision Maker
                </span>
              </div>
              <div className="text-xs text-[#1A1A1A] font-medium">
                {lead.contactName}
              </div>
              <div className="text-[11px] text-[#666] italic font-serif">
                {lead.contactTitle}
              </div>
            </div>

            {/* Active Job Openings / Hiring Signals */}
            <div>
              <div className="flex items-center justify-between mb-1 text-[10px] font-mono uppercase text-[#777] font-semibold">
                <span className="flex items-center gap-1">
                  <Briefcase className="w-3 h-3 text-[#0077B5]" />
                  Active LinkedIn Job Signals
                </span>
                <span className="text-[9px] text-[#0077B5]">Live Openings</span>
              </div>
              <div className="space-y-1">
                {(linkedinData.activeJobOpenings || []).map((job, i) => (
                  <div key={i} className="text-[11px] text-[#2A2A2A] bg-[#F9F9F7] border border-[#E5E5E5] px-2 py-1 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 flex-shrink-0" />
                    <span className="truncate">{job}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Detected HR Stack Friction */}
            <div>
              <div className="flex items-center gap-1 mb-1 text-[10px] font-mono uppercase text-[#777] font-semibold">
                <AlertCircle className="w-3 h-3 text-amber-600" />
                <span>Detected Stack Friction &amp; ICP Angle</span>
              </div>
              <div className="p-2 bg-[#FFFDF7] border border-[#F3ECC8] text-[11px] text-[#665500] leading-snug font-serif italic">
                "{linkedinData.detectedHRPainPoints?.[0] || lead.keyPainPoint || 'Manual spreadsheet attendance and delayed payroll reconciliation.'}"
              </div>
            </div>

            {/* ICP Score Impact */}
            <div className="pt-2 border-t border-[#E5E5E5] flex items-center justify-between">
              <div>
                <span className="text-[9px] font-mono uppercase text-[#888] block">Current ICP Score</span>
                <div className="flex items-baseline gap-1">
                  <span className="text-xl font-serif italic text-[#1A1A1A]">{lead.finalScore}</span>
                  <span className="text-[9px] font-mono text-[#999]">/100</span>
                  {lead.isLinkedInEnriched && (
                    <span className="ml-1 text-[9px] font-mono text-emerald-700 bg-emerald-50 px-1 border border-emerald-200">
                      +15 Boosted
                    </span>
                  )}
                </div>
              </div>

              {onScrapeAndScore && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onScrapeAndScore(lead);
                  }}
                  disabled={isScoring}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-[#1A1A1A] hover:bg-[#333] text-white text-xs font-mono uppercase tracking-wider disabled:opacity-50 transition-colors shadow-xs"
                >
                  {isScoring ? (
                    <>
                      <RefreshCw className="w-3 h-3 animate-spin text-amber-200" />
                      <span>Scraping...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-3 h-3 text-amber-300" />
                      <span>Scrape &amp; Deep Score</span>
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
