import { ICPConfig } from '../types';

export const defaultHRTechICP: ICPConfig = {
  productName: 'Mid-Market HRMS & Payroll Platform',
  productDescription: 'A modern, unified HRMS and automated payroll platform designed to streamline the employee lifecycle, multi-entity payroll, biometric and geo-attendance, performance management, and statutory tax compliance for scaling mid-market companies.',
  idealMinEmployees: 50,
  idealMaxEmployees: 600,
  acceptableMinEmployees: 25,
  acceptableMaxEmployees: 2500,
  targetIndustries: [
    'IT & Software Services',
    'SaaS & Tech Products',
    'FinTech & BFSI',
    'Consulting & Professional Services',
    'E-commerce & D2C Brands',
    'Digital Marketing & Agencies',
    'Healthcare & HealthTech',
    'Logistics & Supply Chain'
  ],
  highValueSignals: [
    'Using Excel/Google Sheets for Payroll or Attendance',
    'Using legacy disconnected desktop software',
    'Currently hiring HR Manager / People Operations / Talent Ops',
    'Distributed/Remote teams across multiple cities or states',
    'Rapid headcount growth (>20% YoY)',
    'High monthly leave/attendance dispute overhead',
    'Recent funding round or expansion announcement'
  ],
  targetTitles: [
    'Chief Human Resources Officer (CHRO)',
    'VP of Human Resources',
    'Head of People & Culture',
    'Director of HR Operations',
    'Head of Talent & People',
    'Chief Operations Officer (COO)',
    'Chief of Staff',
    'Founder / CEO / Co-Founder'
  ],
  weights: {
    sizeWeight: 25,
    industryWeight: 25,
    hrSignalsWeight: 30,
    growthWeight: 10,
    titleWeight: 10
  },
  customPromptInstructions: 'Evaluate against our target mid-market HRMS & payroll platform. Identify the biggest operational HR bottleneck (e.g. payroll reconciliation errors, manual leave approvals, unlinked biometric attendance, lack of employee self-service). Prioritize mid-market companies scaling between 50-600 employees with high friction in their current setup.'
};

// Aliased exports for backwards compatibility
export const defaultMidMarketHRMSICP = defaultHRTechICP;
export const defaultUnthinkableHRMSICP = defaultHRTechICP;
