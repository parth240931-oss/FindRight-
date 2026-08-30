import { Lead, HRTechMaturityLevel, LeadSource } from '../types';

export function exportLeadsToCSV(leads: Lead[], filename = 'scored_hrms_leads.csv') {
  const headers = [
    'Rank',
    'Company Name',
    'Tier',
    'Final Score',
    'Rule Score',
    'AI Score',
    'Why This Lead Fits (Explanation)',
    'Key HR Pain Point',
    'Recommended Outreach Angle',
    'Contact Name',
    'Contact Title',
    'Contact Email',
    'Employee Count',
    'Industry',
    'Current HR Stack',
    'HR Tech Maturity',
    'Hiring Signal',
    'Funding / Stage',
    'Source',
    'Website'
  ];

  const rows = leads.map((lead, index) => [
    index + 1,
    `"${(lead.companyName || '').replace(/"/g, '""')}"`,
    `"${lead.tier}"`,
    lead.finalScore,
    lead.ruleScore,
    lead.aiScore ?? '',
    `"${(lead.whyFits || '').replace(/"/g, '""')}"`,
    `"${(lead.keyPainPoint || '').replace(/"/g, '""')}"`,
    `"${(lead.outreachAngle || '').replace(/"/g, '""')}"`,
    `"${(lead.contactName || '').replace(/"/g, '""')}"`,
    `"${(lead.contactTitle || '').replace(/"/g, '""')}"`,
    `"${lead.contactEmail || ''}"`,
    lead.employeeCount,
    `"${(lead.industry || '').replace(/"/g, '""')}"`,
    `"${(lead.currentHRStack || '').replace(/"/g, '""')}"`,
    `"${lead.hrTechMaturity}"`,
    `"${(lead.hiringSignal || '').replace(/"/g, '""')}"`,
    `"${(lead.fundingStage || '').replace(/"/g, '""')}"`,
    `"${lead.source}"`,
    `"${lead.website || ''}"`
  ]);

  const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export function parseCSV(csvText: string): Partial<Lead>[] {
  const lines = csvText.trim().split(/\r?\n/);
  if (lines.length < 2) return [];

  // Parse header
  const headerLine = lines[0];
  const headers = splitCSVRow(headerLine).map(h => h.trim().toLowerCase());

  const getColIndex = (keywords: string[]) => {
    return headers.findIndex(h => keywords.some(k => h.includes(k)));
  };

  const companyIdx = getColIndex(['company', 'organization', 'account']);
  const nameIdx = getColIndex(['contact', 'full name', 'name', 'first name', 'person']);
  const titleIdx = getColIndex(['title', 'role', 'position', 'job']);
  const emailIdx = getColIndex(['email', 'mail']);
  const sizeIdx = getColIndex(['employee', 'size', 'headcount', 'staff']);
  const industryIdx = getColIndex(['industry', 'sector', 'vertical']);
  const stackIdx = getColIndex(['stack', 'tech', 'software', 'tool', 'hr stack', 'current']);
  const hiringIdx = getColIndex(['hiring', 'signal', 'growth', 'job']);
  const fundingIdx = getColIndex(['funding', 'stage', 'revenue', 'raised']);
  const websiteIdx = getColIndex(['website', 'domain', 'url']);
  const notesIdx = getColIndex(['note', 'comment', 'description', 'summary']);

  const parsedLeads: Partial<Lead>[] = [];

  for (let i = 1; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;

    const row = splitCSVRow(line);
    const company = companyIdx !== -1 ? row[companyIdx] : `Lead ${i}`;
    if (!company) continue;

    const rawSize = sizeIdx !== -1 ? parseInt(row[sizeIdx].replace(/[^0-9]/g, ''), 10) : 100;
    const employeeCount = isNaN(rawSize) || rawSize <= 0 ? 100 : rawSize;

    const stack = stackIdx !== -1 ? row[stackIdx] : 'Unknown';
    let hrTechMaturity: HRTechMaturityLevel = 'Manual/Spreadsheets';
    const lowerStack = stack.toLowerCase();
    if (lowerStack.includes('sheet') || lowerStack.includes('excel') || lowerStack.includes('manual')) {
      hrTechMaturity = 'Manual/Spreadsheets';
    } else if (lowerStack.includes('workday') || lowerStack.includes('rippling')) {
      hrTechMaturity = 'Modern HRMS';
    } else if (lowerStack.includes('sap') || lowerStack.includes('tally') || lowerStack.includes('oracle')) {
      hrTechMaturity = 'Legacy ERP';
    } else if (lowerStack.includes('keka') || lowerStack.includes('greytip') || lowerStack.includes('bamboohr') || lowerStack.includes('zoho')) {
      hrTechMaturity = 'Fragmented Tools';
    }

    parsedLeads.push({
      id: `lead-csv-${Date.now()}-${i}`,
      companyName: company || `Company ${i}`,
      contactName: nameIdx !== -1 && row[nameIdx] ? row[nameIdx] : 'HR Leader',
      contactTitle: titleIdx !== -1 && row[titleIdx] ? row[titleIdx] : 'Head of HR',
      contactEmail: emailIdx !== -1 ? row[emailIdx] : undefined,
      website: websiteIdx !== -1 ? row[websiteIdx] : undefined,
      employeeCount,
      industry: industryIdx !== -1 && row[industryIdx] ? row[industryIdx] : 'IT & Software Services',
      currentHRStack: stack,
      hrTechMaturity,
      hiringSignal: hiringIdx !== -1 ? row[hiringIdx] : 'Active business expansion',
      fundingStage: fundingIdx !== -1 ? row[fundingIdx] : 'Growing Mid-Market',
      source: 'csv',
      notes: notesIdx !== -1 ? row[notesIdx] : ''
    });
  }

  return parsedLeads;
}

function splitCSVRow(row: string): string[] {
  const result: string[] = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < row.length; i++) {
    const char = row[i];
    if (char === '"') {
      if (inQuotes && row[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === ',' && !inQuotes) {
      result.push(current.trim());
      current = '';
    } else {
      current += char;
    }
  }
  result.push(current.trim());
  return result;
}
