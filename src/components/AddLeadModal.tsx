import React, { useState } from 'react';
import { X, Plus, Sparkles } from 'lucide-react';
import { Lead, HRTechMaturityLevel } from '../types';

interface AddLeadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddLead: (leadData: Partial<Lead>) => void;
}

export const AddLeadModal: React.FC<AddLeadModalProps> = ({
  isOpen,
  onClose,
  onAddLead,
}) => {
  const [companyName, setCompanyName] = useState('');
  const [website, setWebsite] = useState('');
  const [contactName, setContactName] = useState('');
  const [contactTitle, setContactTitle] = useState('Head of HR');
  const [contactEmail, setContactEmail] = useState('');
  const [employeeCount, setEmployeeCount] = useState(150);
  const [industry, setIndustry] = useState('IT & Software Services');
  const [city, setCity] = useState('Bengaluru');
  const [country, setCountry] = useState('India');
  const [currentHRStack, setCurrentHRStack] = useState('Excel / Spreadsheets');
  const [hrTechMaturity, setHrTechMaturity] = useState<HRTechMaturityLevel>('Manual/Spreadsheets');
  const [hiringSignal, setHiringSignal] = useState('Expanding engineering and sales teams');
  const [fundingStage, setFundingStage] = useState('Series A');
  const [notes, setNotes] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!companyName.trim()) return;

    onAddLead({
      id: `lead-manual-${Date.now()}`,
      companyName: companyName.trim(),
      website: website.trim() || undefined,
      contactName: contactName.trim() || 'HR Decision Maker',
      contactTitle: contactTitle.trim() || 'Head of People',
      contactEmail: contactEmail.trim() || undefined,
      employeeCount: Number(employeeCount) || 100,
      industry,
      city,
      country,
      currentHRStack,
      hrTechMaturity,
      hiringSignal,
      fundingStage,
      source: 'manual',
      notes,
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-[#FDFCFB] border border-[#E5E5E5] w-full max-w-xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden animate-in fade-in duration-150">
        {/* Header */}
        <div className="p-5 border-b border-[#E5E5E5] bg-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-[#F9F9F7] border border-[#E5E5E5] text-[#1A1A1A]">
              <Plus className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-xl font-serif italic text-[#1A1A1A]">Add Single Lead</h2>
              <p className="text-xs text-[#666]">
                Score an inbound inquiry or prospect against the target ICP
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

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-4 text-xs">
          {/* Company details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-[#666] block mb-1 font-mono text-[11px]">Company Name *</label>
              <input
                type="text"
                required
                placeholder="e.g. Apex Tech Solutions"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                className="w-full bg-white text-[#1A1A1A] p-2.5 border border-[#E5E5E5] focus:outline-none focus:border-[#1A1A1A]"
              />
            </div>

            <div>
              <label className="text-[#666] block mb-1 font-mono text-[11px]">Website</label>
              <input
                type="url"
                placeholder="https://company.example.com"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                className="w-full bg-white text-[#1A1A1A] p-2.5 border border-[#E5E5E5] focus:outline-none focus:border-[#1A1A1A]"
              />
            </div>
          </div>

          {/* Contact Details */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="text-[#666] block mb-1 font-mono text-[11px]">Contact Person</label>
              <input
                type="text"
                placeholder="e.g. Shreya Verma"
                value={contactName}
                onChange={(e) => setContactName(e.target.value)}
                className="w-full bg-white text-[#1A1A1A] p-2.5 border border-[#E5E5E5] focus:outline-none focus:border-[#1A1A1A]"
              />
            </div>

            <div>
              <label className="text-[#666] block mb-1 font-mono text-[11px]">Job Title</label>
              <input
                type="text"
                placeholder="e.g. Head of People & Culture"
                value={contactTitle}
                onChange={(e) => setContactTitle(e.target.value)}
                className="w-full bg-white text-[#1A1A1A] p-2.5 border border-[#E5E5E5] focus:outline-none focus:border-[#1A1A1A]"
              />
            </div>

            <div>
              <label className="text-[#666] block mb-1 font-mono text-[11px]">Email</label>
              <input
                type="email"
                placeholder="shreya@company.com"
                value={contactEmail}
                onChange={(e) => setContactEmail(e.target.value)}
                className="w-full bg-white text-[#1A1A1A] p-2.5 border border-[#E5E5E5] focus:outline-none focus:border-[#1A1A1A] font-mono"
              />
            </div>
          </div>

          {/* Size & Industry */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-[#666] block mb-1 font-mono text-[11px]">
                Headcount (Employees) *
              </label>
              <input
                type="number"
                required
                min="1"
                value={employeeCount}
                onChange={(e) => setEmployeeCount(parseInt(e.target.value) || 0)}
                className="w-full bg-white text-[#1A1A1A] p-2.5 border border-[#E5E5E5] focus:outline-none focus:border-[#1A1A1A] font-mono"
              />
            </div>

            <div>
              <label className="text-[#666] block mb-1 font-mono text-[11px]">Industry Vertical</label>
              <select
                value={industry}
                onChange={(e) => setIndustry(e.target.value)}
                className="w-full bg-white text-[#1A1A1A] p-2.5 border border-[#E5E5E5] focus:outline-none focus:border-[#1A1A1A]"
              >
                <option value="IT & Software Services">IT &amp; Software Services</option>
                <option value="SaaS & Tech Products">SaaS &amp; Tech Products</option>
                <option value="FinTech & BFSI">FinTech &amp; BFSI</option>
                <option value="Consulting & Professional Services">Consulting &amp; Professional Services</option>
                <option value="E-commerce & D2C Brands">E-commerce &amp; D2C Brands</option>
                <option value="Healthcare & HealthTech">Healthcare &amp; HealthTech</option>
                <option value="Logistics & Supply Chain">Logistics &amp; Supply Chain</option>
                <option value="Manufacturing & Industrial">Manufacturing &amp; Industrial</option>
                <option value="Other">Other Vertical</option>
              </select>
            </div>
          </div>

          {/* Current Tech Stack & HR Maturity */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-[#666] block mb-1 font-mono text-[11px]">Current HR / Payroll Stack</label>
              <input
                type="text"
                placeholder="e.g. Google Sheets + Tally, or Greytip"
                value={currentHRStack}
                onChange={(e) => setCurrentHRStack(e.target.value)}
                className="w-full bg-white text-[#1A1A1A] p-2.5 border border-[#E5E5E5] focus:outline-none focus:border-[#1A1A1A]"
              />
            </div>

            <div>
              <label className="text-[#666] block mb-1 font-mono text-[11px]">HR Tech Maturity</label>
              <select
                value={hrTechMaturity}
                onChange={(e) => setHrTechMaturity(e.target.value as HRTechMaturityLevel)}
                className="w-full bg-white text-[#1A1A1A] p-2.5 border border-[#E5E5E5] focus:outline-none focus:border-[#1A1A1A]"
              >
                <option value="Manual/Spreadsheets">Manual / Spreadsheets (Prime Target)</option>
                <option value="Fragmented Tools">Fragmented Tools (High Intent)</option>
                <option value="Legacy ERP">Legacy ERP / Desktop Software</option>
                <option value="Modern HRMS">Modern Cloud HRMS (Low Urgency)</option>
              </select>
            </div>
          </div>

          {/* Hiring Signal & Funding */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-[#666] block mb-1 font-mono text-[11px]">Hiring / Growth Trigger</label>
              <input
                type="text"
                placeholder="e.g. Hiring 30 engineers & 1 HR Ops"
                value={hiringSignal}
                onChange={(e) => setHiringSignal(e.target.value)}
                className="w-full bg-white text-[#1A1A1A] p-2.5 border border-[#E5E5E5] focus:outline-none focus:border-[#1A1A1A]"
              />
            </div>

            <div>
              <label className="text-[#666] block mb-1 font-mono text-[11px]">Funding / Stage</label>
              <input
                type="text"
                placeholder="e.g. Series A ($8M) / Profitable"
                value={fundingStage}
                onChange={(e) => setFundingStage(e.target.value)}
                className="w-full bg-white text-[#1A1A1A] p-2.5 border border-[#E5E5E5] focus:outline-none focus:border-[#1A1A1A]"
              />
            </div>
          </div>

          {/* Notes */}
          <div>
            <label className="text-[#666] block mb-1 font-mono text-[11px]">Additional Context / Notes</label>
            <textarea
              rows={2}
              placeholder="e.g. Inbound inquiry from website contact form asking about attendance integration..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full bg-white text-[#1A1A1A] p-2.5 border border-[#E5E5E5] focus:outline-none focus:border-[#1A1A1A]"
            />
          </div>

          {/* Submit */}
          <div className="pt-4 border-t border-[#E5E5E5] flex items-center justify-between">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-mono uppercase tracking-wider text-[#666] hover:text-[#1A1A1A] border border-[#E5E5E5] bg-white hover:bg-[#F9F9F7] transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex items-center gap-1.5 px-4 py-2 text-xs font-mono uppercase tracking-wider text-white bg-[#1A1A1A] hover:bg-[#333] transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Score &amp; Add Lead</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
