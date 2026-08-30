# Find Right ICP — B2B Sales Qualification & Lead Scoring Engine

**Find Right ICP** is a precision sales qualification and lead scoring workspace built for modern B2B sales development representatives (SDRs), sales operations managers, and growth leaders. 

It combines an **auditable 5-factor weighted deterministic rules engine** with a **Gemini 3.7 Flash AI reasoning layer** and **live LinkedIn talent intelligence scraping** to qualify inbound and outbound prospect accounts instantly.

---

## 🎯 Key Features

- **Dual-Mode Scoring Architecture**:
  - **Deterministic Rules Baseline**: Transparent, 5-factor scoring model that you can mathematically defend to sales leadership (Size, Industry, HR Stack Friction, Hiring Signals, and Decision Maker Persona).
  - **Gemini 3.7 Flash AI Layer**: Synthesizes unstructured notes, funding milestones, and team expansion signals to generate concise 1-line *"Why Fits"* explanations and personalized cold outreach hooks.
- **1,000 Fictionalized Benchmark Indian Companies**:
  - Full-scale synthetic dataset of 1,000 realistic Indian companies spanning tech unicorns, high-growth SaaS, logistics networks, D2C brands, and mid-market IT services.
  - 100% fictionalized company and contact data with safe `.example.in` domains to safeguard privacy while enabling realistic sales-ops stress testing.
- **LinkedIn Intelligence & Talent Signal Scraping**:
  - Simulates live LinkedIn company profile inspection, 6-month talent growth rates, recent HR leadership hires, and active job postings (e.g., *"Urgent: Payroll & Statutory Compliance Lead"*).
  - Calculates dynamic intent score boosts (up to +20 points) based on active hiring velocity.
- **Interactive ICP Tuning**:
  - Live modal to adjust target employee brackets, high-priority vertical industries, high-value triggers, target buyer personas, and custom prompt directives.
  - Instant recalculation of scores across all active leads.
- **Full Sales Ops Workflow**:
  - Multi-source preset switcher (1,000 Indian Companies, Apollo Export, LinkedIn Scrape, Inbound Demo Requests).
  - Drag-and-drop CSV importer with intelligent column auto-mapping.
  - Ranked Lead Table & Visual Kanban Card view with tier filtering (Tier 1 Prime, Tier 2 Strong, Tier 3 Marginal, Disqualified).
  - Deep slide-out drawer with factor breakdowns, LinkedIn intelligence, and outreach openers.
  - One-click CSV export with calculated scores and *"Why Fits"* rationales.

---

## 📐 The 5-Factor Scoring Model

1. **Company Size & Headcount Fit (Weight: 25%)**:
   - Sweet spot: 50 – 600 employees (100% points).
   - Scaling buffers: 25–50 & 600–2,500 employees (partial score).
   - Penalties: Micro teams (<25) and legacy enterprise (>2,500).
2. **Industry Verticals (Weight: 25%)**:
   - Configurable target industries (IT Services, SaaS, FinTech, E-commerce, Logistics, Healthcare).
3. **HR Tech Stack Maturity & Friction (Weight: 30% — Highest Weight)**:
   - High pain: Spreadsheets/Excel, offline biometric machines, disconnected tools.
   - Low pain / high switching barrier: Multi-year modern enterprise ERP (Workday, SAP).
4. **Hiring Triggers & Expansion Signals (Weight: 10%)**:
   - Active hiring of HR specialists, multi-branch office rollouts, or recent funding rounds.
5. **Buyer Persona & Role Fit (Weight: 10%)**:
   - CHRO, VP HR, Head of People, Director HR Operations, COO, Founder.

---

## 💾 Local-Only Persistence Note

> **Note on Data Privacy & Persistence**:  
> For maximum performance and privacy during interactive sessions and demonstrations, all ICP criteria configurations, custom presets, and lead notes are persisted directly in the browser's **`localStorage`** (`find_right_icp_config`). No proprietary lead data or user credentials are sent to or stored in external persistent databases.

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- `GEMINI_API_KEY` (managed via environment variables / AI Studio)

### Development
```bash
npm run dev
```

### Production Build
```bash
npm run build
npm start
```
