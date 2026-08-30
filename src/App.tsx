import React, { useState, useEffect, useMemo } from 'react';
import { 
  sampleDatasets, 
  allSampleLeads 
} from './data/sampleDatasets';
import { defaultHRTechICP } from './data/defaultICP';
import { calculateRuleScore } from './utils/rulesEngine';
import { exportLeadsToCSV } from './utils/csvHelper';
import { Lead, ICPConfig, FilterOptions, DatasetPreset } from './types';

import { Header } from './components/Header';
import { StatsBanner } from './components/StatsBanner';
import { FilterBar } from './components/FilterBar';
import { LeadTable } from './components/LeadTable';
import { LeadCardView } from './components/LeadCardView';
import { LeadDetailDrawer } from './components/LeadDetailDrawer';
import { ICPSettingsModal } from './components/ICPSettingsModal';
import { UploadCSVModal } from './components/UploadCSVModal';
import { AddLeadModal } from './components/AddLeadModal';
import { HowScoringWorksModal } from './components/HowScoringWorksModal';

export default function App() {
  // ICP Config state
  const [icpConfig, setIcpConfig] = useState<ICPConfig>(() => {
    const saved = localStorage.getItem('find_right_icp_config') || localStorage.getItem('hr_tech_icp_config');
    return saved ? JSON.parse(saved) : defaultHRTechICP;
  });

  // Active dataset preset
  const [selectedPresetId, setSelectedPresetId] = useState<string>('india-1000-companies');
  const [leads, setLeads] = useState<Lead[]>(() => {
    return sampleDatasets[0].leads;
  });

  // UI state
  const [viewMode, setViewMode] = useState<'table' | 'cards'>('table');
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isHowScoringWorksOpen, setIsHowScoringWorksOpen] = useState(false);
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [isAddLeadOpen, setIsAddLeadOpen] = useState(false);

  // Scoring operation state
  const [isBatchScoring, setIsBatchScoring] = useState(false);
  const [scoringLeadId, setScoringLeadId] = useState<string | null>(null);
  const [scrapingLeadId, setScrapingLeadId] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<{ title: string; desc?: string; type?: 'info' | 'success' | 'error' } | null>(null);

  // Filter & Search state
  const [filters, setFilters] = useState<FilterOptions>({
    searchQuery: '',
    selectedTier: 'All',
    selectedSource: 'All',
    selectedIndustry: 'All',
    minScore: 0,
    sortBy: 'finalScore',
    sortOrder: 'desc',
  });

  const showToast = (title: string, desc?: string, type: 'info' | 'success' | 'error' = 'success') => {
    setToastMessage({ title, desc, type });
    setTimeout(() => setToastMessage(null), 4000);
  };

  // Recalculate deterministic scores when ICP Config changes
  const handleSaveICPConfig = (newConfig: ICPConfig) => {
    setIcpConfig(newConfig);
    localStorage.setItem('find_right_icp_config', JSON.stringify(newConfig));

    // Re-score leads with new rules
    const updated = leads.map((lead) => {
      const scored = calculateRuleScore(lead, newConfig);
      return {
        ...lead,
        ruleScore: scored.ruleScore,
        finalScore: lead.isAiScored && lead.aiScore !== undefined ? lead.aiScore : scored.ruleScore,
        tier: lead.isAiScored ? lead.tier : scored.tier,
        whyFits: lead.isAiScored ? lead.whyFits : scored.whyFits,
        scoreBreakdown: scored.scoreBreakdown,
        keyPainPoint: lead.keyPainPoint || scored.keyPainPoint,
        outreachAngle: lead.outreachAngle || scored.outreachAngle,
        disqualificationReason: scored.disqualificationReason,
      };
    });

    setLeads(updated);
    showToast('ICP Criteria Updated', 'Recalculated rule scores across all leads.', 'success');
  };

  // Change preset dataset
  const handleSelectPreset = (presetId: string) => {
    setSelectedPresetId(presetId);
    if (presetId === 'custom') return;

    const preset = sampleDatasets.find((p) => p.id === presetId);
    if (preset) {
      // Re-apply current ICP config to preset leads
      const freshScored = preset.leads.map((l) => {
        const scored = calculateRuleScore(l, icpConfig);
        return {
          ...l,
          ruleScore: scored.ruleScore,
          finalScore: scored.ruleScore,
          tier: scored.tier,
          whyFits: scored.whyFits,
          keyPainPoint: scored.keyPainPoint,
          outreachAngle: scored.outreachAngle,
          scoreBreakdown: scored.scoreBreakdown,
          isAiScored: false,
        };
      });
      setLeads(freshScored);
      showToast(`Loaded ${preset.name}`, `${preset.leads.length} leads loaded.`, 'info');
    }
  };

  // Import custom CSV
  const handleImportLeads = (newLeadsRaw: Partial<Lead>[], batchName: string) => {
    const scoredLeads: Lead[] = newLeadsRaw.map((raw, idx) => {
      const fullRaw: Omit<Lead, 'ruleScore' | 'finalScore' | 'tier' | 'whyFits' | 'scoreBreakdown' | 'isAiScored'> = {
        id: raw.id || `lead-imported-${Date.now()}-${idx}`,
        companyName: raw.companyName || `Company ${idx + 1}`,
        website: raw.website,
        contactName: raw.contactName || 'HR Leader',
        contactTitle: raw.contactTitle || 'Head of People',
        contactEmail: raw.contactEmail,
        employeeCount: raw.employeeCount || 100,
        industry: raw.industry || 'IT & Software Services',
        city: raw.city,
        country: raw.country,
        currentHRStack: raw.currentHRStack || 'Spreadsheets',
        hrTechMaturity: raw.hrTechMaturity || 'Manual/Spreadsheets',
        hiringSignal: raw.hiringSignal || 'Active expansion',
        fundingStage: raw.fundingStage || 'Mid-Market',
        source: 'csv',
        notes: raw.notes || '',
      };

      const scored = calculateRuleScore(fullRaw, icpConfig);
      return {
        ...fullRaw,
        ruleScore: scored.ruleScore,
        finalScore: scored.ruleScore,
        tier: scored.tier,
        whyFits: scored.whyFits,
        keyPainPoint: scored.keyPainPoint,
        outreachAngle: scored.outreachAngle,
        scoreBreakdown: scored.scoreBreakdown,
        isAiScored: false,
        disqualificationReason: scored.disqualificationReason,
      };
    });

    setSelectedPresetId('custom');
    setLeads(scoredLeads);
    showToast('Import Complete', `Imported & scored ${scoredLeads.length} leads from ${batchName}.`, 'success');
  };

  // Add single lead
  const handleAddLead = (leadData: Partial<Lead>) => {
    const fullLead: Omit<Lead, 'ruleScore' | 'finalScore' | 'tier' | 'whyFits' | 'scoreBreakdown' | 'isAiScored'> = {
      id: leadData.id || `lead-manual-${Date.now()}`,
      companyName: leadData.companyName || 'New Company',
      website: leadData.website,
      contactName: leadData.contactName || 'HR Decision Maker',
      contactTitle: leadData.contactTitle || 'Head of HR',
      contactEmail: leadData.contactEmail,
      employeeCount: leadData.employeeCount || 100,
      industry: leadData.industry || 'IT & Software Services',
      city: leadData.city,
      country: leadData.country,
      currentHRStack: leadData.currentHRStack || 'Manual Payroll',
      hrTechMaturity: leadData.hrTechMaturity || 'Manual/Spreadsheets',
      hiringSignal: leadData.hiringSignal || 'Team expansion',
      fundingStage: leadData.fundingStage,
      source: 'manual',
      notes: leadData.notes || '',
    };

    const scored = calculateRuleScore(fullLead, icpConfig);
    const newLead: Lead = {
      ...fullLead,
      ruleScore: scored.ruleScore,
      finalScore: scored.ruleScore,
      tier: scored.tier,
      whyFits: scored.whyFits,
      keyPainPoint: scored.keyPainPoint,
      outreachAngle: scored.outreachAngle,
      scoreBreakdown: scored.scoreBreakdown,
      isAiScored: false,
      disqualificationReason: scored.disqualificationReason,
    };

    setLeads((prev) => [newLead, ...prev]);
    showToast('Lead Added & Scored', `${newLead.companyName} scored ${newLead.finalScore}/100 (${newLead.tier}).`, 'success');
  };

  // Delete lead
  const handleDeleteLead = (id: string) => {
    setLeads((prev) => prev.filter((l) => l.id !== id));
    if (selectedLead?.id === id) {
      setSelectedLead(null);
      setIsDrawerOpen(false);
    }
  };

  // Update lead notes
  const handleUpdateLeadNotes = (leadId: string, notes: string) => {
    setLeads((prev) =>
      prev.map((l) => (l.id === leadId ? { ...l, notes } : l))
    );
    if (selectedLead && selectedLead.id === leadId) {
      setSelectedLead((prev) => (prev ? { ...prev, notes } : null));
    }
    showToast('Notes Saved', 'Workflow notes updated.', 'info');
  };

  // AI Deep Score a single lead with Gemini 3.7 Flash
  const handleAIScoreLead = async (lead: Lead) => {
    setScoringLeadId(lead.id);
    try {
      const response = await fetch('/api/score-lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          lead,
          icp: icpConfig,
        }),
      });

      const data = await response.json();
      if (data.success && data.scoring) {
        const s = data.scoring;
        const updatedLead: Lead = {
          ...lead,
          aiScore: s.aiScore,
          finalScore: s.aiScore,
          tier: s.tier,
          whyFits: s.whyFits,
          keyPainPoint: s.keyPainPoint,
          outreachAngle: s.outreachAngle,
          confidence: s.confidence,
          scoreBreakdown: s.scoreBreakdown || lead.scoreBreakdown,
          isAiScored: true,
          aiScoredAt: new Date().toISOString(),
          disqualificationReason: s.disqualificationReason,
        };

        setLeads((prev) => prev.map((l) => (l.id === lead.id ? updatedLead : l)));
        if (selectedLead?.id === lead.id) {
          setSelectedLead(updatedLead);
        }
        showToast('AI Scoring Complete', `${lead.companyName}: ${s.aiScore}/100 (${s.tier})`, 'success');
      } else {
        showToast('AI Scoring Error', data.error || 'Failed to score lead', 'error');
      }
    } catch (err: any) {
      showToast('Scoring Network Error', err.message, 'error');
    } finally {
      setScoringLeadId(null);
    }
  };

  // Live LinkedIn Scraping & Deep Intelligence Scoring
  const handleScrapeLinkedIn = async (lead: Lead) => {
    setScrapingLeadId(lead.id);
    try {
      const response = await fetch('/api/enrich-linkedin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          lead,
          icp: icpConfig,
        }),
      });

      const data = await response.json();
      if (data.success && data.enrichment) {
        const e = data.enrichment;
        const updatedLead: Lead = {
          ...lead,
          linkedinData: e.linkedinData,
          isLinkedInEnriched: true,
          linkedInScoreBoost: e.scoreBoost,
          aiScore: e.enhancedScore,
          finalScore: e.enhancedScore,
          tier: e.tier,
          whyFits: e.whyFits,
          keyPainPoint: e.keyPainPoint,
          outreachAngle: e.outreachAngle,
          confidence: e.confidence,
          scoreBreakdown: e.scoreBreakdown || lead.scoreBreakdown,
          isAiScored: true,
          aiScoredAt: new Date().toISOString(),
        };

        setLeads((prev) => prev.map((l) => (l.id === lead.id ? updatedLead : l)));
        if (selectedLead?.id === lead.id) {
          setSelectedLead(updatedLead);
        }
        showToast('LinkedIn Signals Scraped & Enriched', `${lead.companyName}: +${e.scoreBoost} ICP Boost (${e.enhancedScore}/100)`, 'success');
      } else {
        showToast('LinkedIn Scraping Error', data.error || 'Failed to scrape LinkedIn signals', 'error');
      }
    } catch (err: any) {
      showToast('Scraping Network Error', err.message, 'error');
    } finally {
      setScrapingLeadId(null);
    }
  };

  // Batch AI Scoring with Gemini 3.7 Flash
  const handleBatchAIScore = async () => {
    if (leads.length === 0) return;
    setIsBatchScoring(true);
    showToast('Batch Scoring Started', `Gemini 3.7 Flash analyzing ${leads.length} leads...`, 'info');

    try {
      const response = await fetch('/api/batch-score-leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          leads,
          icp: icpConfig,
        }),
      });

      const data = await response.json();
      if (data.success && Array.isArray(data.results)) {
        const resultsMap = new Map<string, any>(data.results.map((r: any) => [r.id, r]));

        const updatedLeads = leads.map((lead) => {
          const aiResult = resultsMap.get(lead.id);
          if (aiResult) {
            return {
              ...lead,
              aiScore: aiResult.aiScore,
              finalScore: aiResult.aiScore,
              tier: aiResult.tier,
              whyFits: aiResult.whyFits,
              keyPainPoint: aiResult.keyPainPoint,
              outreachAngle: aiResult.outreachAngle,
              confidence: aiResult.confidence,
              scoreBreakdown: aiResult.scoreBreakdown || lead.scoreBreakdown,
              isAiScored: true,
              aiScoredAt: new Date().toISOString(),
              disqualificationReason: aiResult.disqualificationReason,
            };
          }
          return lead;
        });

        setLeads(updatedLeads);
        showToast('Batch AI Scoring Finished', `Enriched ${data.results.length} leads with fit rationales.`, 'success');
      } else {
        showToast('Batch Scoring Error', data.error || 'Failed to process batch', 'error');
      }
    } catch (err: any) {
      showToast('Batch Scoring Error', err.message, 'error');
    } finally {
      setIsBatchScoring(false);
    }
  };

  // Export ranked CSV
  const handleExportCSV = () => {
    exportLeadsToCSV(filteredAndSortedLeads, `Unthinkable_HRMS_Scored_Leads_${new Date().toISOString().slice(0, 10)}.csv`);
    showToast('Export Successful', `Downloaded CSV with ${filteredAndSortedLeads.length} scored leads.`, 'success');
  };

  // Open lead details drawer
  const handleOpenLeadDrawer = (lead: Lead) => {
    setSelectedLead(lead);
    setIsDrawerOpen(true);
  };

  // Available industries for filter dropdown
  const availableIndustries = useMemo(() => {
    const set = new Set<string>();
    leads.forEach((l) => {
      if (l.industry) set.add(l.industry);
    });
    return Array.from(set);
  }, [leads]);

  // Filter & Sort Logic
  const filteredAndSortedLeads = useMemo(() => {
    return leads
      .filter((lead) => {
        // Search query
        if (filters.searchQuery.trim()) {
          const q = filters.searchQuery.toLowerCase();
          const match =
            lead.companyName.toLowerCase().includes(q) ||
            lead.contactName.toLowerCase().includes(q) ||
            lead.contactTitle.toLowerCase().includes(q) ||
            lead.currentHRStack.toLowerCase().includes(q) ||
            lead.whyFits.toLowerCase().includes(q) ||
            (lead.notes && lead.notes.toLowerCase().includes(q)) ||
            (lead.hiringSignal && lead.hiringSignal.toLowerCase().includes(q));
          if (!match) return false;
        }

        // Tier filter
        if (filters.selectedTier !== 'All' && lead.tier !== filters.selectedTier) {
          return false;
        }

        // Source filter
        if (filters.selectedSource !== 'All' && lead.source !== filters.selectedSource) {
          return false;
        }

        // Industry filter
        if (filters.selectedIndustry !== 'All' && lead.industry !== filters.selectedIndustry) {
          return false;
        }

        return true;
      })
      .sort((a, b) => {
        const order = filters.sortOrder === 'asc' ? 1 : -1;
        if (filters.sortBy === 'finalScore') {
          return (a.finalScore - b.finalScore) * order;
        }
        if (filters.sortBy === 'employeeCount') {
          return (a.employeeCount - b.employeeCount) * order;
        }
        if (filters.sortBy === 'companyName') {
          return a.companyName.localeCompare(b.companyName) * order;
        }
        return 0;
      });
  }, [leads, filters]);

  const unscoredCount = leads.filter((l) => !l.isAiScored).length;

  return (
    <div className="min-h-screen bg-[#FDFCFB] text-[#1A1A1A] flex flex-col font-sans selection:bg-[#E5E5E5]">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 animate-in slide-in-from-bottom-5 duration-200">
          <div
            className={`p-4 border shadow-xl max-w-sm flex items-start gap-3 bg-white ${
              toastMessage.type === 'error'
                ? 'border-[#A34444] text-[#A34444]'
                : toastMessage.type === 'info'
                ? 'border-[#1A1A1A] text-[#1A1A1A]'
                : 'border-[#1A1A1A] text-[#1A1A1A]'
            }`}
          >
            <div>
              <p className="text-xs font-bold font-mono uppercase tracking-wider">{toastMessage.title}</p>
              {toastMessage.desc && <p className="text-[11px] text-[#666] mt-0.5 font-serif italic">{toastMessage.desc}</p>}
            </div>
          </div>
        </div>
      )}

      {/* Main Top Header */}
      <Header
        presets={sampleDatasets}
        selectedPresetId={selectedPresetId}
        onSelectPreset={handleSelectPreset}
        onOpenUpload={() => setIsUploadOpen(true)}
        onOpenAddLead={() => setIsAddLeadOpen(true)}
        onOpenSettings={() => setIsSettingsOpen(true)}
        onOpenHowScoringWorks={() => setIsHowScoringWorksOpen(true)}
        onExportCSV={handleExportCSV}
        onBatchAIScore={handleBatchAIScore}
        isBatchScoring={isBatchScoring}
        totalLeadsCount={leads.length}
        unscoredCount={unscoredCount}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Metric Summary & Tier Distribution */}
        <StatsBanner
          leads={leads}
          onFilterTier={(tier) => setFilters((f) => ({ ...f, selectedTier: tier as any }))}
          activeTier={filters.selectedTier}
        />

        {/* Filter, Search & View Controls */}
        <FilterBar
          filters={filters}
          onFilterChange={setFilters}
          availableIndustries={availableIndustries}
          viewMode={viewMode}
          onToggleViewMode={setViewMode}
          totalFilteredCount={filteredAndSortedLeads.length}
          totalLeadsCount={leads.length}
        />

        {/* Lead View (Table or Card grid) */}
        {viewMode === 'table' ? (
          <LeadTable
            leads={filteredAndSortedLeads}
            onSelectLead={handleOpenLeadDrawer}
            onAIScoreLead={handleAIScoreLead}
            onScrapeLinkedIn={handleScrapeLinkedIn}
            onDeleteLead={handleDeleteLead}
            scoringLeadId={scoringLeadId}
            scrapingLeadId={scrapingLeadId}
          />
        ) : (
          <LeadCardView
            leads={filteredAndSortedLeads}
            onSelectLead={handleOpenLeadDrawer}
            onAIScoreLead={handleAIScoreLead}
            onScrapeLinkedIn={handleScrapeLinkedIn}
            onDeleteLead={handleDeleteLead}
            scoringLeadId={scoringLeadId}
            scrapingLeadId={scrapingLeadId}
          />
        )}
      </main>

      {/* Modals & Slide-out Drawers */}
      <LeadDetailDrawer
        lead={selectedLead}
        icp={icpConfig}
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        onAIScoreLead={handleAIScoreLead}
        onScrapeLinkedIn={handleScrapeLinkedIn}
        isScoring={scoringLeadId === selectedLead?.id}
        isScraping={scrapingLeadId === selectedLead?.id}
        onUpdateLeadNotes={handleUpdateLeadNotes}
      />

      <ICPSettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        config={icpConfig}
        onSaveConfig={handleSaveICPConfig}
      />

      <UploadCSVModal
        isOpen={isUploadOpen}
        onClose={() => setIsUploadOpen(false)}
        onImportLeads={handleImportLeads}
      />

      <AddLeadModal
        isOpen={isAddLeadOpen}
        onClose={() => setIsAddLeadOpen(false)}
        onAddLead={handleAddLead}
      />

      <HowScoringWorksModal
        isOpen={isHowScoringWorksOpen}
        onClose={() => setIsHowScoringWorksOpen(false)}
        onOpenSettings={() => setIsSettingsOpen(true)}
      />
    </div>
  );
}
