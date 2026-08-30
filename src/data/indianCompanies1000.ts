import { Lead } from '../types';

export interface RawIndianCompany {
  id: string;
  companyName: string;
  website: string;
  contactName: string;
  contactTitle: string;
  contactEmail: string;
  contactLinkedin: string;
  employeeCount: number;
  industry: string;
  country: string;
  city: string;
  currentHRStack: string;
  hrTechMaturity: 'Manual/Spreadsheets' | 'Fragmented Tools' | 'Legacy ERP' | 'Modern HRMS';
  hiringSignal: string;
  fundingStage: string;
  source: 'linkedin' | 'apollo';
  notes: string;
  linkedinData?: {
    companyUrl: string;
    followerCount: string;
    growthRate: string;
    recentHires: string[];
    activeJobOpenings: string[];
    detectedHRPainPoints: string[];
    peopleLeadership: { name: string; title: string; profileUrl: string }[];
    summary: string;
  };
}

// Master Benchmark Dataset of 1,000 High-Growth Fictionalized Indian Companies
// Spanning SaaS, Mid-Market IT, D2C, FinTech, Manufacturing, Logistics, Healthcare, Agencies & Enterprise
export const rawIndianCompanies1000: RawIndianCompany[] = [
  {
    id: 'in-comp-1',
    companyName: 'Nimbus Cloudworks',
    website: 'https://nimbuscloudworks.example.in',
    contactName: 'Aarav Sharma',
    contactTitle: 'Head of People & Culture',
    contactEmail: 'aarav.sharma@nimbuscloudworks.example.in',
    contactLinkedin: 'https://linkedin.com/company/nimbus-cloudworks-example',
    employeeCount: 280,
    industry: 'SaaS & Tech Products',
    country: 'India',
    city: 'Bengaluru',
    currentHRStack: 'Google Sheets + Tally ERP Payroll',
    hrTechMaturity: 'Manual/Spreadsheets',
    hiringSignal: 'Active expansion: hiring 45 software engineers & 2 HR specialists',
    fundingStage: 'Series B ($18M)',
    source: 'linkedin',
    notes: 'Fast-scaling SaaS platform in sweet-spot size (280 emp); managing attendance on spreadsheets causing reconciliation delays.',
    linkedinData: {
      companyUrl: 'https://linkedin.com/company/nimbus-cloudworks-example',
      followerCount: '42,000+',
      growthRate: '+24% YoY',
      recentHires: ['VP Engineering', 'Senior Talent Partner'],
      activeJobOpenings: ['HR Operations Specialist', 'Senior Full Stack Engineer', 'Compensation Lead'],
      detectedHRPainPoints: ['Manual spreadsheet payroll reconciliation', 'Multi-city leave approval bottlenecks'],
      peopleLeadership: [
        { name: 'Aarav Sharma', title: 'Head of People', profileUrl: 'https://linkedin.com/in/aarav-sharma-sample' },
        { name: 'Pooja Verma', title: 'Talent Acquisition Lead', profileUrl: 'https://linkedin.com/in/pooja-verma-sample' }
      ],
      summary: 'Cloud infrastructure automation software enterprise with engineering hubs in Bengaluru and Pune.'
    }
  },
  {
    id: 'in-comp-2',
    companyName: 'Vantage Retail Co',
    website: 'https://vantageretail.example.in',
    contactName: 'Vikas Sen',
    contactTitle: 'Chief Human Resources Officer',
    contactEmail: 'vikas.sen@vantageretail.example.in',
    contactLinkedin: 'https://linkedin.com/company/vantage-retail-example',
    employeeCount: 420,
    industry: 'E-commerce & D2C Brands',
    country: 'India',
    city: 'Mumbai',
    currentHRStack: 'Keka + Offline Biometric Trackers',
    hrTechMaturity: 'Fragmented Tools',
    hiringSignal: 'Expanding retail footprint across 18 regional outlets',
    fundingStage: 'Series C ($32M)',
    source: 'linkedin',
    notes: 'Multi-outlet retail network facing biometric attendance disconnects and shift scheduling overhead.',
    linkedinData: {
      companyUrl: 'https://linkedin.com/company/vantage-retail-example',
      followerCount: '58,000+',
      growthRate: '+31% YoY',
      recentHires: ['Regional Retail Director', 'Head of Supply Chain HR'],
      activeJobOpenings: ['Store HRBP Lead - West', 'Payroll & Compliance Specialist'],
      detectedHRPainPoints: ['Shift roster mismatch with monthly payroll', 'High associate onboarding turnover'],
      peopleLeadership: [
        { name: 'Vikas Sen', title: 'CHRO', profileUrl: 'https://linkedin.com/in/vikas-sen-sample' },
        { name: 'Kavita Menon', title: 'Head Talent Ops', profileUrl: 'https://linkedin.com/in/kavita-menon-sample' }
      ],
      summary: 'Omnichannel lifestyle and consumer goods brand operating regional store networks and fulfillment centers across India.'
    }
  },
  {
    id: 'in-comp-3',
    companyName: 'Bluepeak Fintech',
    website: 'https://bluepeakfintech.example.in',
    contactName: 'Priya Nair',
    contactTitle: 'SVP & Head of People Operations',
    contactEmail: 'priya.nair@bluepeakfintech.example.in',
    contactLinkedin: 'https://linkedin.com/company/bluepeak-fintech-example',
    employeeCount: 340,
    industry: 'FinTech & BFSI',
    country: 'India',
    city: 'Bengaluru',
    currentHRStack: 'Zoho People + Manual PF/ESI Tax Sheets',
    hrTechMaturity: 'Fragmented Tools',
    hiringSignal: 'Hiring 60+ across compliance, data science, and lending partnerships',
    fundingStage: 'Series B ($22M)',
    source: 'linkedin',
    notes: 'High-growth fintech platform in prime ICP bracket (340 emp); statutory multi-state tax filing requires unified automation.',
    linkedinData: {
      companyUrl: 'https://linkedin.com/company/bluepeak-fintech-example',
      followerCount: '65,000+',
      growthRate: '+28% YoY',
      recentHires: ['Head of Risk & Compliance', 'Lead People Partner'],
      activeJobOpenings: ['Senior HRBP - Lending', 'Statutory Payroll Specialist', 'Talent Lead'],
      detectedHRPainPoints: ['Manual PF/ESI reconciliation across 6 regional state entities', 'Sales incentive calculation errors'],
      peopleLeadership: [
        { name: 'Priya Nair', title: 'SVP & Head of People', profileUrl: 'https://linkedin.com/in/priya-nair-sample' },
        { name: 'Rohit Kulkarni', title: 'Director People Experience', profileUrl: 'https://linkedin.com/in/rohit-kulkarni-sample' }
      ],
      summary: 'Digital payments and SME credit infrastructure provider powering transaction processing for mid-market merchants.'
    }
  },
  {
    id: 'in-comp-4',
    companyName: 'Aether Cloud Systems',
    website: 'https://aethercloud.example.in',
    contactName: 'Rohan Kapoor',
    contactTitle: 'VP Global People Operations',
    contactEmail: 'rohan.kapoor@aethercloud.example.in',
    contactLinkedin: 'https://linkedin.com/company/aether-cloud-example',
    employeeCount: 480,
    industry: 'SaaS & Tech Products',
    country: 'India',
    city: 'Bengaluru',
    currentHRStack: 'Rippling + Spreadsheets for India Payroll',
    hrTechMaturity: 'Fragmented Tools',
    hiringSignal: 'Scaling engineering teams in Bengaluru and Pune',
    fundingStage: 'Series D ($45M)',
    source: 'linkedin',
    notes: 'Global developer software platform with sweet spot headcount; seeks unified Indian statutory payroll and leave management.',
    linkedinData: {
      companyUrl: 'https://linkedin.com/company/aether-cloud-example',
      followerCount: '72,000+',
      growthRate: '+18% YoY',
      recentHires: ['Director Total Rewards', 'Senior HRBP Engineering'],
      activeJobOpenings: ['Global Compensation Analyst', 'People Operations Lead - India'],
      detectedHRPainPoints: ['Dual maintenance of US HRIS and local Indian payroll sheets', 'Remote-first leave policy alignment'],
      peopleLeadership: [
        { name: 'Rohan Kapoor', title: 'VP People Ops', profileUrl: 'https://linkedin.com/in/rohan-kapoor-sample' },
        { name: 'Aditi Rao', title: 'Senior Director People Experience', profileUrl: 'https://linkedin.com/in/aditi-rao-sample' }
      ],
      summary: 'Developer platform and API testing infrastructure enterprise scaling hybrid workforce across Indian tech corridors.'
    }
  },
  {
    id: 'in-comp-5',
    companyName: 'TestOrbit Software Labs',
    website: 'https://testorbit.example.in',
    contactName: 'Gaurav Singhal',
    contactTitle: 'Head of Human Resources',
    contactEmail: 'gaurav.singhal@testorbit.example.in',
    contactLinkedin: 'https://linkedin.com/company/testorbit-example',
    employeeCount: 520,
    industry: 'SaaS & Tech Products',
    country: 'India',
    city: 'Mumbai',
    currentHRStack: 'Keka + Excel Tax Calculator',
    hrTechMaturity: 'Fragmented Tools',
    hiringSignal: 'Hiring 50+ engineers in Mumbai and Pune',
    fundingStage: 'Series B ($20M)',
    source: 'linkedin',
    notes: 'Fast-scaling SaaS company in prime ICP size bracket (520 emp); HR team seeks consolidated statutory compliance and appraisal modules.',
    linkedinData: {
      companyUrl: 'https://linkedin.com/company/testorbit-example',
      followerCount: '48,000+',
      growthRate: '+15% YoY',
      recentHires: ['Lead Talent Acquisition', 'HR Specialist - India Payroll'],
      activeJobOpenings: ['Senior HRBP - Global R&D', 'Statutory Payroll Specialist'],
      detectedHRPainPoints: ['Customization limits for distributed remote engineers', 'Appraisal cycle and peer-review friction'],
      peopleLeadership: [
        { name: 'Gaurav Singhal', title: 'Head of HR', profileUrl: 'https://linkedin.com/in/gaurav-singhal-sample' },
        { name: 'Ankita Verma', title: 'People Partner', profileUrl: 'https://linkedin.com/in/ankita-verma-sample' }
      ],
      summary: 'Software quality testing and test automation platform for enterprise engineering squads.'
    }
  },
  {
    id: 'in-comp-6',
    companyName: 'Pinnacle Securities & Tech',
    website: 'https://pinnaclesec.example.in',
    contactName: 'Ananya Deshmukh',
    contactTitle: 'Chief People Officer',
    contactEmail: 'ananya.deshmukh@pinnaclesec.example.in',
    contactLinkedin: 'https://linkedin.com/company/pinnacle-sec-example',
    employeeCount: 410,
    industry: 'FinTech & BFSI',
    country: 'India',
    city: 'Bengaluru',
    currentHRStack: 'In-house Open Source HR Portal + Tally Payroll',
    hrTechMaturity: 'Legacy ERP',
    hiringSignal: 'Adding compliance & 24x7 customer support specialists',
    fundingStage: 'Bootstrapped Profitable ($15M Net Profit)',
    source: 'linkedin',
    notes: 'Tech-first trading and brokerage platform; customer desk operates multi-shift roasters with sweet spot size (410 emp).',
    linkedinData: {
      companyUrl: 'https://linkedin.com/company/pinnacle-sec-example',
      followerCount: '62,000+',
      growthRate: '+12% YoY',
      recentHires: ['Lead Compliance Officer', 'People Experience Associate'],
      activeJobOpenings: ['HR Compliance Specialist - BFSI', 'Operations Support Lead'],
      detectedHRPainPoints: ['Legacy internal portal requires continuous engineering upkeep', 'Shift allowances and night roasters calculation'],
      peopleLeadership: [
        { name: 'Ananya Deshmukh', title: 'Chief People Officer', profileUrl: 'https://linkedin.com/in/ananya-deshmukh-sample' }
      ],
      summary: 'High-volume algorithmic and retail securities brokerage enterprise with disciplined balance sheet.'
    }
  },
  {
    id: 'in-comp-7',
    companyName: 'Indus Industrial B2B',
    website: 'https://indusprocure.example.in',
    contactName: 'Pankaj Kumar',
    contactTitle: 'Chief Human Resources Officer',
    contactEmail: 'pankaj.kumar@indusprocure.example.in',
    contactLinkedin: 'https://linkedin.com/company/indus-b2b-example',
    employeeCount: 340,
    industry: 'Logistics & Supply Chain',
    country: 'India',
    city: 'Noida',
    currentHRStack: 'Greytip + Spreadsheets for 18 Warehouse Hubs',
    hrTechMaturity: 'Fragmented Tools',
    hiringSignal: 'Adding 45 warehouse operations & supply chain coordinators',
    fundingStage: 'Series C ($28M)',
    source: 'linkedin',
    notes: 'B2B enterprise commerce company with staff across 18 hubs; facing monthly attendance mismatch and overtime disputes.',
    linkedinData: {
      companyUrl: 'https://linkedin.com/company/indus-b2b-example',
      followerCount: '44,000+',
      growthRate: '+22% YoY',
      recentHires: ['Head of Industrial HR', 'Regional Payroll Manager'],
      activeJobOpenings: ['Warehouse Attendance & HRBP', 'Payroll Compliance Lead - Pan India'],
      detectedHRPainPoints: ['Distributed biometric data sync lag from remote warehouses', 'Overtime wage disputes and PF/ESI compliance across 10 states'],
      peopleLeadership: [
        { name: 'Pankaj Kumar', title: 'CHRO', profileUrl: 'https://linkedin.com/in/pankaj-kumar-sample' }
      ],
      summary: 'B2B industrial procurement and supply chain solution provider for mid-market manufacturing enterprises.'
    }
  },
  {
    id: 'in-comp-8',
    companyName: 'OptiVision Retail Networks',
    website: 'https://optivision.example.in',
    contactName: 'Sunil Khanna',
    contactTitle: 'Senior Vice President of Human Resources',
    contactEmail: 'sunil.khanna@optivision.example.in',
    contactLinkedin: 'https://linkedin.com/company/optivision-example',
    employeeCount: 580,
    industry: 'E-commerce & D2C Brands',
    country: 'India',
    city: 'Gurugram',
    currentHRStack: 'Darwinbox + Field Attendance App',
    hrTechMaturity: 'Modern HRMS',
    hiringSignal: 'Opening 40 new optical lifestyle stores across India',
    fundingStage: 'Series D ($50M)',
    source: 'linkedin',
    notes: 'Fast-scaling retail staff requiring daily check-ins, incentive tiers, and streamlined onboarding automation.',
    linkedinData: {
      companyUrl: 'https://linkedin.com/company/optivision-example',
      followerCount: '51,000+',
      growthRate: '+26% YoY',
      recentHires: ['Retail HR Director', 'Head of Talent'],
      activeJobOpenings: ['Regional Retail HRBP - West', 'Store Incentive & Payroll Lead'],
      detectedHRPainPoints: ['Store associate attendance sync delays', 'Commission calculations for retail associates'],
      peopleLeadership: [
        { name: 'Sunil Khanna', title: 'SVP HR', profileUrl: 'https://linkedin.com/in/sunil-khanna-sample' }
      ],
      summary: 'Omnichannel eyewear and optical goods retail brand with physical store networks across 20+ metro regions.'
    }
  },
  {
    id: 'in-comp-9',
    companyName: 'SpeedRoute Freight Logistics',
    website: 'https://speedroute.example.in',
    contactName: 'Abhishek Bannerjee',
    contactTitle: 'VP Human Resources & Ops',
    contactEmail: 'abhishek.b@speedroute.example.in',
    contactLinkedin: 'https://linkedin.com/company/speedroute-example',
    employeeCount: 390,
    industry: 'Logistics & Supply Chain',
    country: 'India',
    city: 'Bengaluru',
    currentHRStack: 'Greytip + Custom Driver Payout Engine',
    hrTechMaturity: 'Fragmented Tools',
    hiringSignal: 'Expanding logistics network to 1,000 regional delivery centers',
    fundingStage: 'Series B ($16M)',
    source: 'linkedin',
    notes: 'Hyperlocal 3PL logistics provider; hubs in 60 cities need geo-fenced hub manager check-ins and instant contractor payouts.',
    linkedinData: {
      companyUrl: 'https://linkedin.com/company/speedroute-example',
      followerCount: '38,000+',
      growthRate: '+29% YoY',
      recentHires: ['Head of Hub Operations HR', 'Lead Talent Acquisition'],
      activeJobOpenings: ['Hub Payroll & Compliance Manager', 'HRBP - Logistics Network'],
      detectedHRPainPoints: ['Tier 2/3 city hub attendance validation', 'Frequent statutory changes in contractor labour regulations'],
      peopleLeadership: [
        { name: 'Abhishek Bannerjee', title: 'VP HR & Ops', profileUrl: 'https://linkedin.com/in/abhishek-bannerjee-sample' }
      ],
      summary: 'On-demand tech logistics platform handling regional parcel distribution and express freight.'
    }
  },
  {
    id: 'in-comp-10',
    companyName: 'VedicBloom Consumer Brands',
    website: 'https://vedicbloom.example.in',
    contactName: 'Tanmay Saxena',
    contactTitle: 'Head of People & Operations',
    contactEmail: 'tanmay.saxena@vedicbloom.example.in',
    contactLinkedin: 'https://linkedin.com/company/vedicbloom-example',
    employeeCount: 260,
    industry: 'E-commerce & D2C Brands',
    country: 'India',
    city: 'Gurugram',
    currentHRStack: 'Keka + Excel for Retail Advisors',
    hrTechMaturity: 'Fragmented Tools',
    hiringSignal: 'Scaling offline retail presence and specialty stores',
    fundingStage: 'Series A ($8.5M)',
    source: 'linkedin',
    notes: 'Fast-growing D2C beauty and wellness brand managing on-field sales advisors with sweet-spot size (260 emp).',
    linkedinData: {
      companyUrl: 'https://linkedin.com/company/vedicbloom-example',
      followerCount: '49,000+',
      growthRate: '+21% YoY',
      recentHires: ['Head of Retail HR', 'Compensation & Benefits Lead'],
      activeJobOpenings: ['Retail Workforce Specialist', 'Statutory Compliance Lead'],
      detectedHRPainPoints: ['Field advisor attendance geotagging and daily sales incentive reconciliation', 'Multi-brand entity HR segregation'],
      peopleLeadership: [
        { name: 'Tanmay Saxena', title: 'Head of People', profileUrl: 'https://linkedin.com/in/tanmay-saxena-sample' }
      ],
      summary: 'D2C organic beauty and wellness brand housing specialized personal care product lines across India.'
    }
  }
];

// Systematic Generator function to build 1,000 authentic fictional Indian companies
export function generate1000IndianCompanies(): RawIndianCompany[] {
  const list: RawIndianCompany[] = [...rawIndianCompanies1000];

  const cityHubs = [
    'Bengaluru', 'Mumbai', 'Gurugram', 'Noida', 'Pune', 'Hyderabad', 
    'Chennai', 'Ahmedabad', 'New Delhi', 'Kolkata', 'Kochi', 'Jaipur', 
    'Indore', 'Chandigarh', 'Coimbatore', 'Bhubaneswar', 'Surat', 'Vadodara'
  ];

  const sectors = [
    'IT & Software Services',
    'SaaS & Tech Products',
    'FinTech & BFSI',
    'E-commerce & D2C Brands',
    'Logistics & Supply Chain',
    'Healthcare & HealthTech',
    'Manufacturing & Industrial',
    'Consulting & Professional Services',
    'EdTech & Learning',
    'Digital Marketing & Agencies',
    'Real Estate & PropTech',
    'Automotive & EV'
  ];

  const firstNames = [
    'Aarav', 'Aditi', 'Alok', 'Amit', 'Ananya', 'Anil', 'Ankita', 'Anshul', 'Arjun', 'Arun',
    'Bhavna', 'Chetan', 'Deepak', 'Divya', 'Gaurav', 'Harish', 'Isha', 'Jitendra', 'Karan', 'Kavita',
    'Madhuri', 'Manish', 'Meera', 'Mohit', 'Naveen', 'Neha', 'Nitin', 'Pallavi', 'Pankaj', 'Pooja',
    'Prateek', 'Priya', 'Rahul', 'Rajesh', 'Ramesh', 'Rhea', 'Rohan', 'Rohit', 'Sachin', 'Sameer',
    'Sandeep', 'Sanjay', 'Shreya', 'Siddharth', 'Sneha', 'Sourabh', 'Sunil', 'Tanvi', 'Tarun', 'Varun',
    'Vikram', 'Vikas', 'Vinay', 'Yash', 'Zoya'
  ];

  const lastNames = [
    'Sharma', 'Verma', 'Gupta', 'Mehta', 'Jain', 'Kapoor', 'Patel', 'Nair', 'Iyer', 'Deshmukh',
    'Rao', 'Chopra', 'Bannerjee', 'Agarwal', 'Hegde', 'Trivedi', 'Shah', 'Chauhan', 'Lodha', 'Wadhwa'
  ];

  const hrTitles = [
    'Chief Human Resources Officer',
    'VP Human Resources',
    'Head of People & Culture',
    'Director of HR Operations',
    'Head of Talent & Total Rewards',
    'Senior Manager - Human Capital',
    'General Manager HR & Compliance',
    'Associate Director - People Operations',
    'Lead HR Business Partner',
    'Head of Employee Experience'
  ];

  const hrStackPresets: { stack: string; maturity: 'Manual/Spreadsheets' | 'Fragmented Tools' | 'Legacy ERP' | 'Modern HRMS'; pain: string }[] = [
    {
      stack: 'Google Sheets + Tally ERP Payroll',
      maturity: 'Manual/Spreadsheets',
      pain: 'Manual attendance collation in Excel and delayed monthly payslips causing employee friction.'
    },
    {
      stack: 'Excel Attendance Trackers + Offline Biometric Machine',
      maturity: 'Manual/Spreadsheets',
      pain: 'Biometric thumb logs lost during network outages, leading to salary calculation errors.'
    },
    {
      stack: 'Greytip (Basic Tier) + WhatsApp Groups for Leaves',
      maturity: 'Fragmented Tools',
      pain: 'No employee self-service mobile app; HR bombarded with routine tax deduction inquiries.'
    },
    {
      stack: 'Keka (Legacy Contract) + Disjointed Performance Sheets',
      maturity: 'Fragmented Tools',
      pain: 'Performance reviews conducted on Google Docs without automated increment tie-ins to payroll.'
    },
    {
      stack: 'Zoho People (Standard) + Manual PF/ESI Portals',
      maturity: 'Fragmented Tools',
      pain: 'Statutory compliance requires manual challan preparation across 8 state jurisdictions.'
    },
    {
      stack: 'Custom In-House HR Portal built on PHP (Outdated)',
      maturity: 'Legacy ERP',
      pain: 'Legacy portal server crashes on 30th of every month during bulk salary generation.'
    },
    {
      stack: 'SAP SuccessFactors / Workday (Multi-Year Contract)',
      maturity: 'Modern HRMS',
      pain: 'High per-user enterprise licensing costs, rigid workflows, and slow customization cycles.'
    },
    {
      stack: 'Darwinbox + Manual Shift Rosters',
      maturity: 'Modern HRMS',
      pain: 'Complex shift rotation and overtime calculation requires supplementary Excel workbooks.'
    }
  ];

  const fundingPresets = [
    'Series A ($4M-$8M)',
    'Series B ($12M-$25M)',
    'Series C ($30M-$60M)',
    'Seed Funded ($1.5M)',
    'Bootstrapped Profitable ($5M-$20M ARR)',
    'Profitable Mid-Market',
    'Public Listed (NSE/BSE)'
  ];

  const companyPrefixes = [
    'Nimbus', 'Vortex', 'Aether', 'Zephyr', 'Pinnacle', 'Kaveri', 'Indus', 'Vyom', 'Crestview', 'Trident',
    'Zenith', 'Aero', 'Sahara', 'BlueSky', 'Prism', 'Nova', 'Matrix', 'Quantum', 'Horizon', 'Starlight',
    'Solaris', 'Titan', 'Valence', 'Apex', 'Sterling', 'Beacon', 'Summit', 'Everest', 'Ganges', 'Deccan',
    'Himalaya', 'Surya', 'Agni', 'Vayu', 'Varuna', 'Garuda', 'Ashoka', 'Kuber', 'Lakshmi', 'Mitra',
    'Arya', 'Vedanta', 'Sutra', 'Yantra', 'Optima', 'Astral', 'Nexus', 'Integra', 'Vanguard', 'Catalyst',
    'Bluepeak', 'Vantage'
  ];

  const companySuffixes = [
    'Cloudworks', 'Retail Co', 'Fintech', 'Technologies', 'Cloud Systems', 'Logistics & Supply', 
    'FinTech Solutions', 'Digital Media', 'HealthTech Labs', 'Consumer Brands', 'Infra Services', 
    'Consulting Group', 'Robotics & EV', 'Retail Hub', 'Pharma Science', 'Capital Partners', 
    'Analytics Labs', 'Interactive Media', 'Engineering Systems', 'Software Labs', 'Commerce Direct', 
    'Data Networks', 'Mobility Tech'
  ];

  // Generate 1,000 distinct fictional companies
  let counter = 1;
  while (list.length < 1000) {
    const pfx = companyPrefixes[(counter * 7 + list.length) % companyPrefixes.length];
    const sfx = companySuffixes[(counter * 11 + list.length) % companySuffixes.length];
    const city = cityHubs[(counter * 3) % cityHubs.length];
    const compName = `${pfx} ${sfx}`;
    const industry = sectors[counter % sectors.length];
    const stackPreset = hrStackPresets[counter % hrStackPresets.length];
    const funding = fundingPresets[counter % fundingPresets.length];
    const firstName = firstNames[(counter * 5) % firstNames.length];
    const lastName = lastNames[(counter * 3) % lastNames.length];
    const contactDisplayName = `${firstName} ${lastName}`;
    const title = hrTitles[counter % hrTitles.length];

    // Distribute headcount: 70% in sweet spot 50-600, 20% in 600-1500, 10% in <50
    let empCount = 0;
    if (counter % 10 === 0) {
      empCount = 20 + (counter % 28); // 20-48 emp
    } else if (counter % 10 <= 7) {
      empCount = 60 + ((counter * 41) % 520); // 60 - 580 emp (Sweet spot)
    } else {
      empCount = 650 + ((counter * 73) % 1800); // 650 - 2450 emp
    }

    const domainSlug = `${pfx.toLowerCase()}${sfx.toLowerCase().replace(/[^a-z0-9]/g, '')}${counter % 200 || ''}`;
    const email = `${firstName.toLowerCase()}.${lastName.toLowerCase()}@${domainSlug}.example.in`;
    const linkedinHandle = `https://linkedin.com/company/${domainSlug}-example`;

    list.push({
      id: `in-comp-${list.length + 1}`,
      companyName: compName,
      website: `https://${domainSlug}.example.in`,
      contactName: contactDisplayName,
      contactTitle: title,
      contactEmail: email,
      contactLinkedin: linkedinHandle,
      employeeCount: empCount,
      industry,
      country: 'India',
      city,
      currentHRStack: stackPreset.stack,
      hrTechMaturity: stackPreset.maturity,
      hiringSignal: `Active expansion: hiring ${10 + (counter % 25)} members in ${city}`,
      fundingStage: funding,
      source: counter % 2 === 0 ? 'linkedin' : 'apollo',
      notes: `Mid-market Indian company in ${city}. ${stackPreset.pain}`,
      linkedinData: {
        companyUrl: linkedinHandle,
        followerCount: `${5 + (counter % 45)}k followers`,
        growthRate: `+${6 + (counter % 28)}% 6-mo growth`,
        recentHires: [`HR Lead - ${city}`, 'Talent Acquisition Partner'],
        activeJobOpenings: [`Hiring ${3 + (counter % 8)} roles in ${city}`, 'HR Operations Executive'],
        detectedHRPainPoints: [stackPreset.pain, `Multi-branch payroll consolidation in ${city}`],
        peopleLeadership: [
          { name: contactDisplayName, title, profileUrl: `https://linkedin.com/in/${firstName.toLowerCase()}-${lastName.toLowerCase()}-sample` }
        ],
        summary: `${compName} is a high-growth company based in ${city}, India with ${empCount} employees.`
      }
    });

    counter++;
  }

  return list;
}

export const indianCompanies1000Raw = generate1000IndianCompanies();
