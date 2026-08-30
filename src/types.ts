export type LeadTier = 'Tier 1' | 'Tier 2' | 'Tier 3' | 'Disqualified';
export type LeadSource = 'apollo' | 'linkedin' | 'inbound' | 'csv' | 'manual';
export type HRTechMaturityLevel = 'Manual/Spreadsheets' | 'Fragmented Tools' | 'Legacy ERP' | 'Modern HRMS' | 'Unknown';

export interface ScoreBreakdown {
  sizeScore: number; // 0-100 normalized
  industryScore: number; // 0-100 normalized
  hrMaturityScore: number; // 0-100 normalized
  hiringGrowthScore: number; // 0-100 normalized
  roleFitScore: number; // 0-100 normalized
}

export interface LinkedInPerson {
  name: string;
  title: string;
  profileUrl?: string;
}

export interface LinkedInData {
  companyUrl?: string;
  followerCount?: string;
  growthRate?: string;
  recentHires?: string[];
  activeJobOpenings?: string[];
  detectedHRPainPoints?: string[];
  peopleLeadership?: LinkedInPerson[];
  summary?: string;
  lastScrapedAt?: string;
}

export interface Lead {
  id: string;
  companyName: string;
  website?: string;
  contactName: string;
  contactTitle: string;
  contactEmail?: string;
  contactLinkedin?: string;
  employeeCount: number;
  industry: string;
  country?: string;
  city?: string;
  currentHRStack: string;
  hrTechMaturity: HRTechMaturityLevel;
  hiringSignal?: string;
  fundingStage?: string;
  source: LeadSource;
  notes?: string;

  // LinkedIn Intelligence & Scraping
  linkedinData?: LinkedInData;
  isLinkedInEnriched?: boolean;
  linkedInScoreBoost?: number;
  linkedInInsights?: string;

  // Scoring attributes
  ruleScore: number;
  aiScore?: number;
  finalScore: number;
  tier: LeadTier;
  whyFits: string;
  keyPainPoint?: string;
  outreachAngle?: string;
  outreachDraft?: string;
  confidence?: 'High' | 'Medium' | 'Low';
  scoreBreakdown: ScoreBreakdown;
  isAiScored: boolean;
  aiScoredAt?: string;
  aiScoringError?: string;
  disqualificationReason?: string;
}

export interface ICPConfig {
  productName: string;
  productDescription: string;
  idealMinEmployees: number;
  idealMaxEmployees: number;
  acceptableMinEmployees: number;
  acceptableMaxEmployees: number;
  targetIndustries: string[];
  highValueSignals: string[];
  targetTitles: string[];
  weights: {
    sizeWeight: number;
    industryWeight: number;
    hrSignalsWeight: number;
    growthWeight: number;
    titleWeight: number;
  };
  customPromptInstructions?: string;
}

export interface DatasetPreset {
  id: string;
  name: string;
  source: LeadSource;
  description: string;
  badge: string;
  leads: Lead[];
}

export interface FilterOptions {
  searchQuery: string;
  selectedTier: LeadTier | 'All';
  selectedSource: LeadSource | 'All';
  selectedIndustry: string | 'All';
  minScore: number;
  sortBy: 'finalScore' | 'employeeCount' | 'companyName' | 'aiScore';
  sortOrder: 'asc' | 'desc';
}
