import React from 'react';
import { Search, Filter, ArrowUpDown, LayoutGrid, LayoutList, X } from 'lucide-react';
import { FilterOptions, LeadTier, LeadSource } from '../types';

interface FilterBarProps {
  filters: FilterOptions;
  onFilterChange: (newFilters: FilterOptions) => void;
  availableIndustries: string[];
  viewMode: 'table' | 'cards';
  onToggleViewMode: (mode: 'table' | 'cards') => void;
  totalFilteredCount: number;
  totalLeadsCount: number;
}

export const FilterBar: React.FC<FilterBarProps> = ({
  filters,
  onFilterChange,
  availableIndustries,
  viewMode,
  onToggleViewMode,
  totalFilteredCount,
  totalLeadsCount,
}) => {
  const tiers: (LeadTier | 'All')[] = ['All', 'Tier 1', 'Tier 2', 'Tier 3', 'Disqualified'];
  const sources: { label: string; value: LeadSource | 'All' }[] = [
    { label: 'All Sources', value: 'All' },
    { label: 'Apollo.io Export', value: 'apollo' },
    { label: 'LinkedIn Scrape', value: 'linkedin' },
    { label: 'Inbound Inquiries', value: 'inbound' },
    { label: 'CSV Upload', value: 'csv' },
    { label: 'Manual Entry', value: 'manual' },
  ];

  const hasActiveFilters = 
    filters.searchQuery !== '' || 
    filters.selectedTier !== 'All' || 
    filters.selectedSource !== 'All' || 
    filters.selectedIndustry !== 'All';

  const resetFilters = () => {
    onFilterChange({
      ...filters,
      searchQuery: '',
      selectedTier: 'All',
      selectedSource: 'All',
      selectedIndustry: 'All',
    });
  };

  return (
    <div className="space-y-3 mb-6">
      {/* Top row: Search, Tier Pills, View switcher */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        {/* Search input */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#777] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            id="lead-search-input"
            type="text"
            placeholder="Filter prospects, HR tech stack, pain points..."
            value={filters.searchQuery}
            onChange={(e) => onFilterChange({ ...filters, searchQuery: e.target.value })}
            className="w-full bg-white text-[#1A1A1A] text-xs pl-9 pr-9 py-2.5 border border-[#E5E5E5] focus:outline-none focus:border-[#1A1A1A] transition-all placeholder:text-[#999]"
          />
          {filters.searchQuery && (
            <button
              onClick={() => onFilterChange({ ...filters, searchQuery: '' })}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#777] hover:text-[#1A1A1A]"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Tier Filter Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0 scrollbar-none">
          {tiers.map((tier) => {
            const isActive = filters.selectedTier === tier;
            return (
              <button
                key={tier}
                onClick={() => onFilterChange({ ...filters, selectedTier: tier })}
                className={`px-3 py-1.5 text-xs font-mono uppercase tracking-wider whitespace-nowrap transition-all border ${
                  isActive
                    ? 'bg-[#1A1A1A] text-white border-[#1A1A1A] font-semibold'
                    : 'bg-white text-[#555] hover:text-[#1A1A1A] hover:bg-[#F9F9F7] border-[#E5E5E5]'
                }`}
              >
                {tier}
              </button>
            );
          })}
        </div>

        {/* View Mode Toggle */}
        <div className="flex items-center gap-1 self-end lg:self-auto bg-white p-1 border border-[#E5E5E5]">
          <button
            onClick={() => onToggleViewMode('table')}
            className={`p-1.5 text-xs transition-colors ${
              viewMode === 'table' ? 'bg-[#1A1A1A] text-white' : 'text-[#777] hover:text-[#1A1A1A]'
            }`}
            title="Ranked Table View"
          >
            <LayoutList className="w-4 h-4" />
          </button>
          <button
            onClick={() => onToggleViewMode('cards')}
            className={`p-1.5 text-xs transition-colors ${
              viewMode === 'cards' ? 'bg-[#1A1A1A] text-white' : 'text-[#777] hover:text-[#1A1A1A]'
            }`}
            title="Card Grid View"
          >
            <LayoutGrid className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Secondary Row: Dropdown Filters & Sort */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs">
        <div className="flex flex-wrap items-center gap-3">
          {/* Industry dropdown */}
          <div className="flex items-center gap-1.5">
            <span className="text-[#666] font-mono text-[11px] uppercase tracking-wider">Industry:</span>
            <select
              aria-label="Filter by Industry"
              value={filters.selectedIndustry}
              onChange={(e) => onFilterChange({ ...filters, selectedIndustry: e.target.value })}
              className="bg-white text-[#1A1A1A] text-xs px-2.5 py-1.5 border border-[#E5E5E5] focus:outline-none focus:border-[#1A1A1A]"
            >
              <option value="All">All Industries</option>
              {availableIndustries.map((ind) => (
                <option key={ind} value={ind}>
                  {ind}
                </option>
              ))}
            </select>
          </div>

          {/* Source dropdown */}
          <div className="flex items-center gap-1.5">
            <span className="text-[#666] font-mono text-[11px] uppercase tracking-wider">Source:</span>
            <select
              aria-label="Filter by Lead Source"
              value={filters.selectedSource}
              onChange={(e) => onFilterChange({ ...filters, selectedSource: e.target.value as LeadSource | 'All' })}
              className="bg-white text-[#1A1A1A] text-xs px-2.5 py-1.5 border border-[#E5E5E5] focus:outline-none focus:border-[#1A1A1A]"
            >
              {sources.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>

          {hasActiveFilters && (
            <button
              onClick={resetFilters}
              className="flex items-center gap-1 text-[#666] hover:text-[#1A1A1A] text-xs px-2 py-1 bg-white border border-[#E5E5E5] transition-colors"
            >
              <X className="w-3 h-3" />
              Reset Filters
            </button>
          )}
        </div>

        {/* Sort Controls & Counter */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <ArrowUpDown className="w-3.5 h-3.5 text-[#777]" />
            <span className="text-[#666] font-mono text-[11px] uppercase tracking-wider">Sort:</span>
            <select
              aria-label="Sort leads by"
              value={`${filters.sortBy}-${filters.sortOrder}`}
              onChange={(e) => {
                const [by, order] = e.target.value.split('-');
                onFilterChange({
                  ...filters,
                  sortBy: by as any,
                  sortOrder: order as any,
                });
              }}
              className="bg-white text-[#1A1A1A] text-xs px-2.5 py-1.5 border border-[#E5E5E5] focus:outline-none focus:border-[#1A1A1A]"
            >
              <option value="finalScore-desc">ICP Score (Highest First)</option>
              <option value="finalScore-asc">ICP Score (Lowest First)</option>
              <option value="employeeCount-desc">Employees (Largest First)</option>
              <option value="employeeCount-asc">Employees (Smallest First)</option>
              <option value="companyName-asc">Company Name (A-Z)</option>
            </select>
          </div>

          <span className="text-[#777] text-xs border-l border-[#E5E5E5] pl-3 font-mono">
            Showing <strong className="text-[#1A1A1A]">{totalFilteredCount}</strong> of {totalLeadsCount}
          </span>
        </div>
      </div>
    </div>
  );
};
