import type { ActionItem, Barrier, DonorCommitment, RaciAssignment } from "./types";

export const defaultActions: ActionItem[] = [
  {
    id: "A1",
    name: "Digital Farm Extension Services",
    description: "National digital advisory network delivering climate-smart guidance to farmers.",
    phase: "Phase1_2030",
    capIndicators: ["R.9", "R.15", "R.41"],
    funding: ["EAFRD", "EIP-AGRI"],
    strategicThemes: ["Knowledge transfer", "Digital transformation"],
    kpis: ["150k farmers onboarded", "40% of services delivered digitally"]
  },
  {
    id: "A2",
    name: "Climate-Resilient Irrigation Infrastructure",
    description: "Modernize irrigation systems with water-efficient and climate-resilient designs.",
    phase: "Phase1_2030",
    capIndicators: ["R.15", "R.20", "R.29"],
    funding: ["EAFRD", "CRISS"],
    strategicThemes: ["Water stewardship", "Climate mitigation"],
    kpis: ["35% reduction in water losses", "50,000 ha upgraded"]
  },
  {
    id: "A3",
    name: "Soil Health Monitoring and Restoration Program",
    description: "National soil monitoring with targeted restoration of chernozem hotspots.",
    phase: "Phase2_2040",
    capIndicators: ["R.1", "R.15", "R.29"],
    funding: ["EAFRD"],
    strategicThemes: ["Soil resilience", "Biodiversity"],
    kpis: ["Annual soil carbon reporting", "15% improvement in soil organic matter"]
  },
  {
    id: "A4",
    name: "Farmer Risk Insurance Scheme",
    description: "Scaled climate risk insurance with EU-aligned risk management design.",
    phase: "Phase1_2030",
    capIndicators: ["R.9", "R.15"],
    funding: ["CRISS"],
    strategicThemes: ["Risk management"],
    kpis: ["300k farmers insured", "90% payout delivery within 30 days"]
  },
  {
    id: "A5",
    name: "Agroforestry and Shelterbelts Expansion",
    description: "Expand shelterbelts and agroforestry corridors to protect soils and biodiversity.",
    phase: "Phase2_2040",
    capIndicators: ["R.15", "R.29", "R.33"],
    funding: ["EAFRD", "LEADER"],
    strategicThemes: ["Biodiversity", "Landscape resilience"],
    kpis: ["1200 km shelterbelts restored", "20% biodiversity index gain"]
  },
  {
    id: "A6",
    name: "Rural Cooperative Development for Climate Adaptation",
    description: "Strengthen cooperative networks for climate-ready finance and services.",
    phase: "Phase3_2055",
    capIndicators: ["R.36", "R.39", "R.41"],
    funding: ["LEADER", "EIP-AGRI"],
    strategicThemes: ["Rural vitality", "Innovation"],
    kpis: ["500 cooperatives revitalized", "25% increase in cooperative finance access"]
  }
];

export const defaultBarriers: Barrier[] = [
  {
    id: "B1",
    actionId: "A1",
    type: "institutional",
    severity: 4,
    urgency: 5,
    description: "Institutional fragmentation between extension agencies."
  },
  {
    id: "B2",
    actionId: "A1",
    type: "technical",
    severity: 3,
    urgency: 4,
    description: "Limited digital infrastructure in rural areas."
  },
  {
    id: "B3",
    actionId: "A2",
    type: "financial",
    severity: 5,
    urgency: 5,
    description: "High upfront capital costs for irrigation retrofits."
  },
  {
    id: "B4",
    actionId: "A2",
    type: "policy",
    severity: 4,
    urgency: 3,
    description: "Water rights policy gaps for allocation."
  },
  {
    id: "B5",
    actionId: "A3",
    type: "technical",
    severity: 3,
    urgency: 2,
    description: "Limited soil monitoring technical capacity."
  },
  {
    id: "B6",
    actionId: "A3",
    type: "institutional",
    severity: 3,
    urgency: 2,
    description: "Farmer adoption resistance."
  },
  {
    id: "B7",
    actionId: "A4",
    type: "policy",
    severity: 5,
    urgency: 4,
    description: "Unclear regulatory framework for insurance." 
  },
  {
    id: "B8",
    actionId: "A4",
    type: "financial",
    severity: 4,
    urgency: 4,
    description: "Insufficient budget allocation for risk pools."
  },
  {
    id: "B9",
    actionId: "A5",
    type: "institutional",
    severity: 4,
    urgency: 2,
    description: "Land tenure conflicts in priority zones."
  },
  {
    id: "B10",
    actionId: "A5",
    type: "technical",
    severity: 2,
    urgency: 2,
    description: "Limited nursery capacity for native species."
  },
  {
    id: "B11",
    actionId: "A6",
    type: "policy",
    severity: 3,
    urgency: 1,
    description: "Weak cooperative legislation."
  },
  {
    id: "B12",
    actionId: "A6",
    type: "financial",
    severity: 3,
    urgency: 2,
    description: "Limited access to finance for cooperatives."
  }
];

export const defaultRaciAssignments: RaciAssignment[] = [
  {
    actionId: "A1",
    responsible: "MAPF Digital Services",
    accountable: "MAPF",
    consulted: ["Ministry of Digital Transformation", "FAO"],
    informed: ["Oblast Administrations", "Farmer Associations"]
  },
  {
    actionId: "A2",
    responsible: "State Water Agency",
    accountable: "MAPF",
    consulted: ["Ministry of Environment", "World Bank"],
    informed: ["Oblast Administrations", "Water User Groups"]
  },
  {
    actionId: "A3",
    responsible: "Soil Protection Unit",
    accountable: "Ministry of Environment",
    consulted: ["Academy of Agrarian Sciences"],
    informed: ["MAPF", "Research Institutions"]
  },
  {
    actionId: "A4",
    responsible: "Risk Management Directorate",
    accountable: "Ministry of Finance",
    consulted: ["MAPF", "EU Delegation"],
    informed: ["Insurance Providers", "Farmer Associations"]
  },
  {
    actionId: "A5",
    responsible: "Forest Restoration Agency",
    accountable: "Ministry of Environment",
    consulted: ["MAPF", "LEADER Councils"],
    informed: ["Oblast Administrations"]
  },
  {
    actionId: "A6",
    responsible: "Rural Development Agency",
    accountable: "MAPF",
    consulted: ["Cooperative Union", "EIP-AGRI"],
    informed: ["Regional Chambers of Commerce"]
  }
];

export const defaultDonorCommitments: DonorCommitment[] = [
  { actionId: "A1", committed: true, notes: "EU Digital Agriculture grant pipeline" },
  { actionId: "A2", committed: false, notes: "Awaiting co-finance" },
  { actionId: "A3", committed: true, notes: "FAO technical program" },
  { actionId: "A4", committed: false, notes: "Policy design pending" },
  { actionId: "A5", committed: true, notes: "LEADER regional pilots" },
  { actionId: "A6", committed: false, notes: "Phase 3 prospect" }
];

export const institutions = [
  "MAPF",
  "Ministry of Environment",
  "Ministry of Finance",
  "State Water Agency",
  "MAPF Digital Services",
  "Rural Development Agency",
  "Forest Restoration Agency"
];
