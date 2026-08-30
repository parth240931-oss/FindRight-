import { Lead, ICPConfig, ScoreBreakdown, LeadTier } from '../types';

export function calculateRuleScore(
  lead: Omit<Lead, 'ruleScore' | 'finalScore' | 'tier' | 'whyFits' | 'scoreBreakdown' | 'isAiScored'>,
  icp: ICPConfig
): {
  ruleScore: number;
  tier: LeadTier;
  whyFits: string;
  keyPainPoint: string;
  outreachAngle: string;
  scoreBreakdown: ScoreBreakdown;
  disqualificationReason?: string;
} {
  // 1. Size Score (0-100)
  let sizeScore = 0;
  const count = lead.employeeCount;
  if (count >= icp.idealMinEmployees && count <= icp.idealMaxEmployees) {
    sizeScore = 100;
  } else if (count >= icp.acceptableMinEmployees && count < icp.idealMinEmployees) {
    // 25 to 50: scales 60 -> 95
    sizeScore = 60 + Math.round(((count - icp.acceptableMinEmployees) / (icp.idealMinEmployees - icp.acceptableMinEmployees)) * 35);
  } else if (count > icp.idealMaxEmployees && count <= icp.acceptableMaxEmployees) {
    // 600 to 2500: scales 90 -> 50
    sizeScore = 90 - Math.round(((count - icp.idealMaxEmployees) / (icp.acceptableMaxEmployees - icp.idealMaxEmployees)) * 40);
  } else if (count < icp.acceptableMinEmployees) {
    sizeScore = Math.max(10, Math.round((count / icp.acceptableMinEmployees) * 30));
  } else {
    // > acceptableMaxEmployees (huge enterprise)
    sizeScore = 40;
  }

  // 2. Industry Score (0-100)
  let industryScore = 40; // baseline
  const lowerIndustry = lead.industry.toLowerCase();
  const matchedIndustry = icp.targetIndustries.find(ind => 
    lowerIndustry.includes(ind.toLowerCase()) || ind.toLowerCase().includes(lowerIndustry)
  );

  if (matchedIndustry) {
    if (
      lowerIndustry.includes('software') || 
      lowerIndustry.includes('saas') || 
      lowerIndustry.includes('it & software') ||
      lowerIndustry.includes('tech') ||
      lowerIndustry.includes('services') ||
      lowerIndustry.includes('consulting') ||
      lowerIndustry.includes('fintech')
    ) {
      industryScore = 100;
    } else {
      industryScore = 85;
    }
  } else if (
    lowerIndustry.includes('retail') || 
    lowerIndustry.includes('manufacturing') || 
    lowerIndustry.includes('logistics') ||
    lowerIndustry.includes('health')
  ) {
    industryScore = 70;
  } else if (lowerIndustry.includes('government') || lowerIndustry.includes('non-profit')) {
    industryScore = 30;
  }

  // 3. HR Tech Maturity & Signals Score (0-100)
  let hrMaturityScore = 50;
  const stack = (lead.currentHRStack || '').toLowerCase();
  const notes = (lead.notes || '').toLowerCase();
  const maturity = lead.hrTechMaturity;

  if (
    maturity === 'Manual/Spreadsheets' || 
    stack.includes('sheet') || 
    stack.includes('excel') || 
    stack.includes('manual') ||
    stack.includes('none')
  ) {
    // Prime target for unified HRMS migration
    hrMaturityScore = 95;
  } else if (
    maturity === 'Fragmented Tools' || 
    stack.includes('fragmented') || 
    stack.includes('multiple') || 
    stack.includes('greytip') ||
    stack.includes('keka') ||
    stack.includes('bamboohr') ||
    stack.includes('quickbooks')
  ) {
    hrMaturityScore = 85;
  } else if (maturity === 'Legacy ERP' || stack.includes('sap') || stack.includes('tally') || stack.includes('oracle')) {
    hrMaturityScore = 70;
  } else if (maturity === 'Modern HRMS' || stack.includes('workday') || stack.includes('rippling')) {
    hrMaturityScore = 35; // Already has modern enterprise HRMS
  }

  // 4. Hiring & Growth Signals (0-100)
  let hiringGrowthScore = 50;
  const signal = (lead.hiringSignal || '').toLowerCase();
  const funding = (lead.fundingStage || '').toLowerCase();

  if (signal.includes('hr') || signal.includes('people') || signal.includes('talent') || signal.includes('operations')) {
    hiringGrowthScore = 95;
  } else if (signal.includes('rapid') || signal.includes('growth') || signal.includes('expanding') || signal.includes('hiring') || signal.includes('>20%')) {
    hiringGrowthScore = 85;
  } else if (funding.includes('series') || funding.includes('growth') || funding.includes('profitable')) {
    hiringGrowthScore = 80;
  } else if (signal.includes('layoff') || signal.includes('downsizing') || signal.includes('freeze')) {
    hiringGrowthScore = 20;
  }

  // 5. Contact / Role Fit Score (0-100)
  let roleFitScore = 50;
  const title = lead.contactTitle.toLowerCase();
  if (
    title.includes('chro') || 
    title.includes('head of people') || 
    title.includes('vp hr') || 
    title.includes('vp people') || 
    title.includes('director of hr') || 
    title.includes('head of hr')
  ) {
    roleFitScore = 100;
  } else if (
    title.includes('hr') || 
    title.includes('people ops') || 
    title.includes('talent') || 
    title.includes('chief of staff') || 
    title.includes('coo')
  ) {
    roleFitScore = 85;
  } else if (title.includes('founder') || title.includes('ceo')) {
    roleFitScore = lead.employeeCount < 150 ? 90 : 60;
  } else if (title.includes('manager') || title.includes('lead')) {
    roleFitScore = 65;
  }

  // Total Weighted Calculation
  const totalWeight =
    icp.weights.sizeWeight +
    icp.weights.industryWeight +
    icp.weights.hrSignalsWeight +
    icp.weights.growthWeight +
    icp.weights.titleWeight;

  const rawScore =
    (sizeScore * icp.weights.sizeWeight +
      industryScore * icp.weights.industryWeight +
      hrMaturityScore * icp.weights.hrSignalsWeight +
      hiringGrowthScore * icp.weights.growthWeight +
      roleFitScore * icp.weights.titleWeight) /
    totalWeight;

  const ruleScore = Math.min(100, Math.max(0, Math.round(rawScore)));

  // Tier determination
  let tier: LeadTier = 'Tier 3';
  let disqualificationReason: string | undefined;

  if (lead.employeeCount < 15) {
    tier = 'Disqualified';
    disqualificationReason = 'Headcount under 15; company too small for complete enterprise HRMS.';
  } else if (ruleScore >= 80) {
    tier = 'Tier 1';
  } else if (ruleScore >= 60) {
    tier = 'Tier 2';
  } else if (ruleScore >= 40) {
    tier = 'Tier 3';
  } else {
    tier = 'Disqualified';
    disqualificationReason = 'Low ICP fit score across company size, tech stack, and industry profile.';
  }

  // Generate rule-based 'Why Fits' one-liner
  const whyFits = generateRuleWhyFits(lead, ruleScore, tier, sizeScore, hrMaturityScore, hiringGrowthScore);
  const keyPainPoint = generateKeyPainPoint(lead);
  const outreachAngle = generateOutreachAngle(lead, keyPainPoint);

  return {
    ruleScore,
    tier,
    whyFits,
    keyPainPoint,
    outreachAngle,
    scoreBreakdown: {
      sizeScore,
      industryScore,
      hrMaturityScore,
      hiringGrowthScore,
      roleFitScore,
    },
    disqualificationReason,
  };
}

function generateRuleWhyFits(
  lead: Omit<Lead, 'ruleScore' | 'finalScore' | 'tier' | 'whyFits' | 'scoreBreakdown' | 'isAiScored'>,
  score: number,
  tier: LeadTier,
  sizeScore: number,
  hrScore: number,
  growthScore: number
): string {
  if (tier === 'Disqualified') {
    return `${lead.companyName} (${lead.employeeCount} emp) falls outside sweet spot with ${lead.currentHRStack || 'incompatible stack'}.`;
  }

  const stackMention = lead.currentHRStack ? `replacing ${lead.currentHRStack}` : 'upgrading manual HR workflow';
  
  if (tier === 'Tier 1') {
    if (lead.hiringSignal && lead.hiringSignal.toLowerCase().includes('hr')) {
      return `Prime ICP: ${lead.employeeCount} headcount in ${lead.industry} actively expanding People team while ${stackMention}.`;
    }
    return `Prime ICP: Sweet-spot size (${lead.employeeCount} employees) in high-fit ${lead.industry} with immediate need for unified payroll & attendance ${stackMention}.`;
  }

  if (tier === 'Tier 2') {
    return `Strong Fit: Solid ${lead.industry} company (${lead.employeeCount} emp) ripe for automated HR workflows as headcount scales.`;
  }

  return `Moderate Fit: Potential prospect (${lead.employeeCount} emp, ${lead.industry}), evaluate buying urgency for HR software renewal.`;
}

function generateKeyPainPoint(
  lead: Omit<Lead, 'ruleScore' | 'finalScore' | 'tier' | 'whyFits' | 'scoreBreakdown' | 'isAiScored'>
): string {
  const stack = (lead.currentHRStack || '').toLowerCase();
  const count = lead.employeeCount;

  if (stack.includes('sheet') || stack.includes('excel') || stack.includes('manual')) {
    return `Managing ${count} employees manually via spreadsheets leads to frequent payroll delays and attendance reconciliation errors.`;
  }
  if (stack.includes('fragmented') || stack.includes('multiple')) {
    return `Data silos between attendance, leave tracking, and payroll requiring redundant double entry every pay cycle.`;
  }
  if (stack.includes('bamboohr') || stack.includes('quickbooks')) {
    return `Lacks localized biometric sync and unified multi-location attendance rules as team grows past ${count} members.`;
  }
  if (count > 200) {
    return `Scalability friction in performance appraisals and compliance audits across expanding departments.`;
  }
  return `Inefficient manual leave approvals and lack of an all-in-one employee self-service portal.`;
}

function generateOutreachAngle(
  lead: Omit<Lead, 'ruleScore' | 'finalScore' | 'tier' | 'whyFits' | 'scoreBreakdown' | 'isAiScored'>,
  painPoint: string
): string {
  const firstName = lead.contactName.split(' ')[0] || 'there';
  return `Hi ${firstName}, noticed ${lead.companyName}'s rapid growth to ${lead.employeeCount}+ team members. Most ${lead.industry} leaders we speak with struggle with ${painPoint.toLowerCase()} — our mid-market HRMS platform streamlines this into a single automated workflow.`;
}
