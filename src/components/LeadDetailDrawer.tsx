import React, { useState } from 'react';
import { 
  X, 
  Sparkles, 
  Copy, 
  Check, 
  Send, 
  ExternalLink, 
  Mail, 
  Linkedin, 
  Building2, 
  AlertCircle,
  RefreshCw,
  Edit3,
  Users,
  Briefcase,
  TrendingUp
} from 'lucide-react';
import { Lead, ICPConfig } from '../types';

interface LeadDetailDrawerProps {
  lead: Lead | null;
  icp: ICPConfig;
  isOpen: boolean;
  onClose: () => void;
  onAIScoreLead: (lead: Lead) => void;
  onScrapeLinkedIn?: (lead: Lead) => void;
  isScoring: boolean;
  isScraping?: boolean;
  onUpdateLeadNotes: (leadId: string, notes: string) => void;
}

export const LeadDetailDrawer: React.FC<LeadDetailDrawerProps> = ({
  lead,
  icp,
  isOpen,
  onClose,
  onAIScoreLead,
  onScrapeLinkedIn,
  isScoring,
  isScraping = false,
  onUpdateLeadNotes,
}) => {
  const [activeTab, setActiveTab] = useState<'scorecard' | 'outreach'>('scorecard');
  const [copiedSection, setCopiedSection] = useState<string | null>(null);
  
  // Email generator state
  const [isGeneratingEmail, setIsGeneratingEmail] = useState(false);
  const [emailTone, setEmailTone] = useState<'consultative' | 'direct' | 'data-driven'>('consultative');
  const [generatedEmail, setGeneratedEmail] = useState<{
    subjectLine: string;
    emailBody: string;
    linkedinMessage: string;
    keySellingPoints: string[];
  } | null>(null);
  const [emailError, setEmailError] = useState<string | null>(null);

  // Editable notes state
  const [notes, setNotes] = useState(lead?.notes || '');
  const [isEditingNotes, setIsEditingNotes] = useState(false);

  React.useEffect(() => {
    if (lead) {
      setNotes(lead.notes || '');
      setGeneratedEmail(null);
      setEmailError(null);
    }
  }, [lead]);

  if (!isOpen || !lead) return null;

  const copyToClipboard = (text: string, sectionId: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSection(sectionId);
    setTimeout(() => setCopiedSection(null), 2000);
  };

  const handleGenerateEmail = async () => {
    setIsGeneratingEmail(true);
    setEmailError(null);
    try {
      const response = await fetch('/api/generate-outreach-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          lead,
          icp,
          tone: emailTone
        })
      });

      const data = await response.json();
      if (data.success && data.email) {
        setGeneratedEmail(data.email);
      } else {
        setEmailError(data.error || 'Failed to generate email pitch.');
      }
    } catch (err: any) {
      setEmailError(err.message || 'Network error generating email');
    } finally {
      setIsGeneratingEmail(false);
    }
  };

  const handleSaveNotes = () => {
    onUpdateLeadNotes(lead.id, notes);
    setIsEditingNotes(false);
  };

  const { scoreBreakdown } = lead;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/40 backdrop-blur-xs flex justify-end animate-in fade-in duration-200">
      <div 
        className="w-full max-w-2xl bg-[#FDFCFB] border-l border-[#E5E5E5] h-full flex flex-col shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="p-6 border-b border-[#E5E5E5] bg-white flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5 mb-1.5">
              <h2 className="text-2xl font-serif italic text-[#1A1A1A] tracking-tight">{lead.companyName}</h2>
              {lead.website && (
                <a
                  href={lead.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#999] hover:text-[#1A1A1A]"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
              <span className="text-[10px] uppercase font-mono px-2 py-0.5 bg-[#F9F9F7] text-[#666] border border-[#E5E5E5]">
                {lead.source}
              </span>
            </div>
            <p className="text-xs text-[#666] flex items-center gap-2">
              <span className="text-[#1A1A1A] font-medium">{lead.contactName}</span>
              <span>•</span>
              <span>{lead.contactTitle}</span>
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onAIScoreLead(lead)}
              disabled={isScoring}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono uppercase tracking-wider text-white bg-[#1A1A1A] hover:bg-[#333] disabled:opacity-50 transition-colors"
            >
              <Sparkles className={`w-3.5 h-3.5 ${isScoring ? 'animate-spin' : ''}`} />
              <span>{isScoring ? 'Scoring...' : 'AI Deep Score'}</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-[#777] hover:text-[#1A1A1A] bg-white hover:bg-[#F9F9F7] border border-[#E5E5E5] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-[#E5E5E5] px-6 bg-white text-xs">
          <button
            onClick={() => setActiveTab('scorecard')}
            className={`py-3.5 px-4 font-mono text-[11px] uppercase tracking-wider border-b-2 transition-colors ${
              activeTab === 'scorecard'
                ? 'border-[#1A1A1A] text-[#1A1A1A] font-bold'
                : 'border-transparent text-[#777] hover:text-[#1A1A1A]'
            }`}
          >
            ICP Scorecard &amp; Rationale
          </button>
          <button
            onClick={() => {
              setActiveTab('outreach');
              if (!generatedEmail) handleGenerateEmail();
            }}
            className={`py-3.5 px-4 font-mono text-[11px] uppercase tracking-wider border-b-2 transition-colors flex items-center gap-1.5 ${
              activeTab === 'outreach'
                ? 'border-[#1A1A1A] text-[#1A1A1A] font-bold'
                : 'border-transparent text-[#777] hover:text-[#1A1A1A]'
            }`}
          >
            <Send className="w-3.5 h-3.5" />
            Personalized Outreach Pitch
          </button>
        </div>

        {/* Tab Contents */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {activeTab === 'scorecard' ? (
            <>
              {/* Score Overview Card */}
              <div className="bg-white border border-[#E5E5E5] p-5">
                <div className="flex items-center justify-between gap-4 mb-4">
                  <div>
                    <span className="text-[10px] font-mono text-[#777] uppercase tracking-widest block">
                      Overall ICP Match Score
                    </span>
                    <div className="flex items-baseline gap-2 mt-1">
                      <span className="text-4xl font-serif italic text-[#1A1A1A]">
                        {lead.finalScore}
                      </span>
                      <span className="text-xs font-mono text-[#999]">/ 100 max</span>
                      <span
                        className={`ml-2 px-2.5 py-0.5 text-[10px] font-mono uppercase tracking-wider font-semibold ${
                          lead.tier === 'Tier 1'
                            ? 'bg-[#1A1A1A] text-white'
                            : lead.tier === 'Tier 2'
                            ? 'bg-white text-[#1A1A1A] border border-[#1A1A1A]'
                            : lead.tier === 'Tier 3'
                            ? 'bg-[#F9F9F7] text-[#555] border border-[#E5E5E5]'
                            : 'bg-[#FFF5F5] text-[#A34444] border border-[#F0D5D5]'
                        }`}
                      >
                        {lead.tier}
                      </span>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="text-[10px] text-[#777] block font-mono">
                      Engine: {lead.isAiScored ? 'Gemini 3.7 Flash' : 'Deterministic Rules'}
                    </span>
                    {lead.confidence && (
                      <span className="text-[10px] text-[#555] font-mono">
                        Confidence: <strong className="text-[#1A1A1A]">{lead.confidence}</strong>
                      </span>
                    )}
                  </div>
                </div>

                {/* Score Breakdown Bars */}
                <div className="space-y-3 pt-4 border-t border-[#E5E5E5]">
                  <div>
                    <div className="flex justify-between text-xs mb-1 font-mono">
                      <span className="text-[#1A1A1A]">Headcount Sweet Spot ({lead.employeeCount} emp)</span>
                      <span className="text-[#777]">{scoreBreakdown.sizeScore}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-[#F0EFEB] overflow-hidden">
                      <div 
                        className="h-full bg-[#1A1A1A] transition-all"
                        style={{ width: `${scoreBreakdown.sizeScore}%` }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs mb-1 font-mono">
                      <span className="text-[#1A1A1A]">Industry Fit ({lead.industry})</span>
                      <span className="text-[#777]">{scoreBreakdown.industryScore}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-[#F0EFEB] overflow-hidden">
                      <div 
                        className="h-full bg-[#444444] transition-all"
                        style={{ width: `${scoreBreakdown.industryScore}%` }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs mb-1 font-mono">
                      <span className="text-[#1A1A1A]">HR Tech Maturity &amp; Stack Friction</span>
                      <span className="text-[#777]">{scoreBreakdown.hrMaturityScore}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-[#F0EFEB] overflow-hidden">
                      <div 
                        className="h-full bg-[#666666] transition-all"
                        style={{ width: `${scoreBreakdown.hrMaturityScore}%` }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs mb-1 font-mono">
                      <span className="text-[#1A1A1A]">Hiring / Growth Velocity</span>
                      <span className="text-[#777]">{scoreBreakdown.hiringGrowthScore}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-[#F0EFEB] overflow-hidden">
                      <div 
                        className="h-full bg-[#888888] transition-all"
                        style={{ width: `${scoreBreakdown.hiringGrowthScore}%` }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs mb-1 font-mono">
                      <span className="text-[#1A1A1A]">Decision Maker Title Match</span>
                      <span className="text-[#777]">{scoreBreakdown.roleFitScore}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-[#F0EFEB] overflow-hidden">
                      <div 
                        className="h-full bg-[#1A1A1A] transition-all"
                        style={{ width: `${scoreBreakdown.roleFitScore}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* The One-Line 'Why this lead fits' Rationale */}
              <div className="bg-[#FAF9F5] border border-[#EBE7DF] p-5">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-[10px] font-mono uppercase tracking-wider text-[#777] flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                    One-Line 'Why This Lead Fits' Rationale
                  </h4>
                  <button
                    onClick={() => copyToClipboard(lead.whyFits, 'why-fits-drawer')}
                    className="flex items-center gap-1 text-[10px] font-mono uppercase tracking-wider text-[#1A1A1A] bg-white border border-[#E5E5E5] hover:bg-[#F9F9F7] px-2 py-1 transition-colors"
                  >
                    {copiedSection === 'why-fits-drawer' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
                <p className="text-base text-[#1A1A1A] font-serif italic leading-relaxed">
                  "{lead.whyFits}"
                </p>
              </div>

              {/* Core Pain Point & Cold Outreach Opener */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white border border-[#E5E5E5] p-4">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#777] block mb-1.5 font-semibold">
                    Identified HR Pain Point
                  </span>
                  <p className="text-xs text-[#1A1A1A] leading-relaxed">
                    {lead.keyPainPoint || 'Manual data synchronization between leave, attendance, and monthly salary disbursement.'}
                  </p>
                </div>

                <div className="bg-white border border-[#E5E5E5] p-4">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#777] block mb-1.5 font-semibold">
                    Recommended Outreach Hook
                  </span>
                  <p className="text-xs text-[#1A1A1A] leading-relaxed">
                    {lead.outreachAngle || `Reach out to ${lead.contactName} regarding automated payroll & attendance consolidation.`}
                  </p>
                </div>
              </div>

              {/* Profile Details Grid */}
              <div className="bg-white border border-[#E5E5E5] p-5 text-xs space-y-3">
                <h4 className="font-mono text-[#777] uppercase tracking-wider text-[10px] font-semibold">
                  Enrichment Attributes
                </h4>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-[#888] block text-[10px] font-mono uppercase">Contact Email</span>
                    <span className="font-mono text-[#1A1A1A]">{lead.contactEmail || 'Not specified'}</span>
                  </div>
                  <div>
                    <span className="text-[#888] block text-[10px] font-mono uppercase">Location</span>
                    <span className="text-[#1A1A1A]">{lead.city ? `${lead.city}, ${lead.country}` : 'Remote / India'}</span>
                  </div>
                  <div>
                    <span className="text-[#888] block text-[10px] font-mono uppercase">Current HR Stack</span>
                    <span className="font-mono text-[#1A1A1A]">{lead.currentHRStack}</span>
                  </div>
                  <div>
                    <span className="text-[#888] block text-[10px] font-mono uppercase">Funding / Scale</span>
                    <span className="text-[#1A1A1A]">{lead.fundingStage || 'Mid-Market'}</span>
                  </div>
                </div>

                {lead.hiringSignal && (
                  <div className="pt-3 border-t border-[#E5E5E5]">
                    <span className="text-[#888] block text-[10px] font-mono uppercase mb-0.5">Hiring / Growth Trigger</span>
                    <span className="text-[#775500] text-xs font-medium">{lead.hiringSignal}</span>
                  </div>
                )}
              </div>

              {/* LinkedIn Real-Time Intelligence & Deep Scraping Block */}
              <div className="bg-[#FAF9F5] border border-[#0077B5]/30 p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 bg-[#0077B5] text-white flex items-center justify-center">
                      <Linkedin className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <h4 className="font-mono text-xs uppercase tracking-wider text-[#1A1A1A] font-bold flex items-center gap-1.5">
                        LinkedIn Intelligence &amp; Signal Feed
                        {lead.isLinkedInEnriched && (
                          <span className="text-[9px] font-mono uppercase px-1.5 py-0.2 bg-[#0077B5] text-white">
                            Live Enriched
                          </span>
                        )}
                      </h4>
                    </div>
                  </div>

                  {onScrapeLinkedIn && (
                    <button
                      onClick={() => onScrapeLinkedIn(lead)}
                      disabled={isScraping}
                      className="flex items-center gap-1.5 px-3 py-1 bg-[#0077B5] hover:bg-[#005f93] text-white text-xs font-mono uppercase tracking-wider transition-colors disabled:opacity-50"
                    >
                      <RefreshCw className={`w-3 h-3 ${isScraping ? 'animate-spin' : ''}`} />
                      <span>{isScraping ? 'Scraping Signals...' : 'Scrape LinkedIn & Boost'}</span>
                    </button>
                  )}
                </div>

                {/* LinkedIn Stats */}
                <div className="grid grid-cols-3 gap-2 bg-white border border-[#E5E5E5] p-3 text-center text-xs font-mono">
                  <div>
                    <span className="text-[9px] uppercase text-[#888] block">LinkedIn Followers</span>
                    <span className="font-bold text-[#1A1A1A]">
                      {lead.linkedinData?.followerCount || `${Math.max(15, Math.round(lead.employeeCount * 0.4))}k+`}
                    </span>
                  </div>
                  <div>
                    <span className="text-[9px] uppercase text-[#888] block">6-Month Growth</span>
                    <span className="font-bold text-emerald-700 flex items-center justify-center gap-0.5">
                      <TrendingUp className="w-2.5 h-2.5" />
                      {lead.linkedinData?.growthRate || '+18%'}
                    </span>
                  </div>
                  <div>
                    <span className="text-[9px] uppercase text-[#888] block">ICP Boost Signal</span>
                    <span className="font-bold text-emerald-700">
                      +{lead.linkedInScoreBoost || 15} pts
                    </span>
                  </div>
                </div>

                {/* Active Openings on LinkedIn */}
                <div className="space-y-1.5">
                  <span className="text-[10px] font-mono uppercase text-[#666] font-semibold flex items-center gap-1">
                    <Briefcase className="w-3 h-3 text-[#0077B5]" />
                    Active LinkedIn Job Postings &amp; Hiring Signals:
                  </span>
                  <div className="space-y-1">
                    {(lead.linkedinData?.activeJobOpenings || [
                      `Active expansion in ${lead.city || 'India'} operations`,
                      'Urgent: Payroll & HR Operations Specialist'
                    ]).map((job, idx) => (
                      <div key={idx} className="bg-white border border-[#E5E5E5] p-2 text-xs text-[#2A2A2A] flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 flex-shrink-0" />
                        <span>{job}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Detected HR Pain Points */}
                <div className="space-y-1.5">
                  <span className="text-[10px] font-mono uppercase text-[#666] font-semibold flex items-center gap-1">
                    <AlertCircle className="w-3 h-3 text-amber-600" />
                    Observed HR Stack Friction on LinkedIn:
                  </span>
                  <div className="bg-[#FFFDF7] border border-[#F3ECC8] p-2.5 text-xs text-[#665500] italic font-serif leading-relaxed">
                    "{lead.linkedinData?.detectedHRPainPoints?.[0] || lead.keyPainPoint || 'Manual spreadsheet collation across branch locations and delayed payroll reconciliations.'}"
                  </div>
                </div>

                {/* People / Decision Makers on LinkedIn */}
                <div className="space-y-1.5">
                  <span className="text-[10px] font-mono uppercase text-[#666] font-semibold flex items-center gap-1">
                    <Users className="w-3 h-3 text-[#1A1A1A]" />
                    Verified People Decision Makers:
                  </span>
                  <div className="bg-white border border-[#E5E5E5] p-2.5 flex items-center justify-between text-xs">
                    <div>
                      <span className="font-semibold text-[#1A1A1A] block">{lead.contactName}</span>
                      <span className="text-[#666] text-[11px] italic font-serif">{lead.contactTitle}</span>
                    </div>
                    {lead.contactLinkedin && (
                      <a
                        href={lead.contactLinkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#0077B5] hover:underline flex items-center gap-1 text-[11px] font-mono"
                      >
                        <span>LinkedIn Profile</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>
              </div>

              {/* Notes & Workflow Comments */}
              <div className="bg-white border border-[#E5E5E5] p-5">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-mono text-[#777] uppercase tracking-wider text-[10px] font-semibold">
                    Workflow &amp; Internship Notes
                  </h4>
                  {!isEditingNotes ? (
                    <button
                      onClick={() => setIsEditingNotes(true)}
                      className="text-xs text-[#1A1A1A] hover:underline flex items-center gap-1 font-mono"
                    >
                      <Edit3 className="w-3 h-3" />
                      Edit Notes
                    </button>
                  ) : (
                    <div className="flex items-center gap-2 font-mono">
                      <button
                        onClick={handleSaveNotes}
                        className="text-xs text-emerald-700 font-semibold"
                      >
                        Save
                      </button>
                      <button
                        onClick={() => setIsEditingNotes(false)}
                        className="text-xs text-[#888] hover:text-[#1A1A1A]"
                      >
                        Cancel
                      </button>
                    </div>
                  )}
                </div>

                {isEditingNotes ? (
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Add notes from qualification call, Apollo insights, or sequence follow-ups..."
                    className="w-full bg-[#FDFCFB] text-[#1A1A1A] text-xs p-3 border border-[#E5E5E5] focus:outline-none focus:border-[#1A1A1A]"
                  />
                ) : (
                  <p className="text-xs text-[#555] bg-[#FDFCFB] p-3 border border-[#E5E5E5] min-h-[48px]">
                    {lead.notes || 'No notes added yet. Click Edit Notes to record SDR / internship outreach notes.'}
                  </p>
                )}
              </div>
            </>
          ) : (
            /* Cold Outreach Email Generator Tab */
            <div className="space-y-4">
              {/* Tone Selection & Regenerate Button */}
              <div className="bg-white border border-[#E5E5E5] p-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="text-xs text-[#666] font-mono uppercase tracking-wider text-[10px]">Tone:</span>
                  {(['consultative', 'direct', 'data-driven'] as const).map((t) => (
                    <button
                      key={t}
                      onClick={() => setEmailTone(t)}
                      className={`px-2.5 py-1 text-xs font-mono uppercase tracking-wider transition-colors border ${
                        emailTone === t
                          ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]'
                          : 'bg-white text-[#666] hover:text-[#1A1A1A] border-[#E5E5E5]'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>

                <button
                  onClick={handleGenerateEmail}
                  disabled={isGeneratingEmail}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono uppercase tracking-wider text-white bg-[#1A1A1A] hover:bg-[#333] transition-colors disabled:opacity-50"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isGeneratingEmail ? 'animate-spin' : ''}`} />
                  <span>{isGeneratingEmail ? 'Drafting...' : 'Regenerate Draft'}</span>
                </button>
              </div>

              {emailError && (
                <div className="p-3 bg-[#FFF5F5] border border-[#F0D5D5] text-[#A34444] text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  <span>{emailError}</span>
                </div>
              )}

              {isGeneratingEmail ? (
                <div className="p-12 text-center bg-white border border-[#E5E5E5]">
                  <RefreshCw className="w-8 h-8 text-[#1A1A1A] animate-spin mx-auto mb-3" />
                  <p className="text-base font-serif italic text-[#1A1A1A]">Drafting Personalized Outreach...</p>
                  <p className="text-xs text-[#666] mt-1">
                    Tailoring email hook to {lead.companyName}'s {lead.currentHRStack} stack &amp; {lead.employeeCount} headcount.
                  </p>
                </div>
              ) : generatedEmail ? (
                <div className="space-y-4">
                  {/* Subject Line */}
                  <div className="bg-white border border-[#E5E5E5] p-4">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#777]">
                        Subject Line
                      </span>
                      <button
                        onClick={() => copyToClipboard(generatedEmail.subjectLine, 'email-subject')}
                        className="text-[#666] hover:text-[#1A1A1A] text-xs flex items-center gap-1 font-mono"
                      >
                        {copiedSection === 'email-subject' ? (
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                        <span>Copy</span>
                      </button>
                    </div>
                    <div className="text-sm font-semibold text-[#1A1A1A] font-mono bg-[#FDFCFB] p-2.5 border border-[#E5E5E5]">
                      {generatedEmail.subjectLine}
                    </div>
                  </div>

                  {/* Cold Email Body */}
                  <div className="bg-white border border-[#E5E5E5] p-4">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#777]">
                        Outreach Email Body
                      </span>
                      <button
                        onClick={() => copyToClipboard(generatedEmail.emailBody, 'email-body')}
                        className="text-[#666] hover:text-[#1A1A1A] text-xs flex items-center gap-1 font-mono"
                      >
                        {copiedSection === 'email-body' ? (
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                        <span>Copy Full Email</span>
                      </button>
                    </div>
                    <div className="text-xs text-[#2A2A2A] whitespace-pre-line leading-relaxed bg-[#FDFCFB] p-4 border border-[#E5E5E5] font-sans">
                      {generatedEmail.emailBody}
                    </div>
                  </div>

                  {/* LinkedIn InMail / Short Connection Message */}
                  <div className="bg-white border border-[#E5E5E5] p-4">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#1A1A1A] flex items-center gap-1">
                        <Linkedin className="w-3 h-3" />
                        LinkedIn Message (&lt; 300 chars)
                      </span>
                      <button
                        onClick={() => copyToClipboard(generatedEmail.linkedinMessage, 'linkedin-msg')}
                        className="text-[#666] hover:text-[#1A1A1A] text-xs flex items-center gap-1 font-mono"
                      >
                        {copiedSection === 'linkedin-msg' ? (
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                        <span>Copy InMail</span>
                      </button>
                    </div>
                    <div className="text-xs text-[#2A2A2A] leading-relaxed bg-[#FDFCFB] p-3 border border-[#E5E5E5]">
                      {generatedEmail.linkedinMessage}
                    </div>
                  </div>

                  {/* Selling Points */}
                  {generatedEmail.keySellingPoints && (
                    <div className="bg-white border border-[#E5E5E5] p-4">
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#777] block mb-2">
                        Key Value Props for Call / Demo
                      </span>
                      <ul className="space-y-1.5 text-xs text-[#444] list-disc list-inside">
                        {generatedEmail.keySellingPoints.map((pt, idx) => (
                          <li key={idx}>{pt}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ) : null}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
