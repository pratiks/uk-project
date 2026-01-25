export type Phase = "Phase1_2030" | "Phase2_2040" | "Phase3_2055";
export type BarrierType = "policy" | "financial" | "institutional" | "technical";
export type FundingMechanism = "EAFRD" | "EAGF" | "CRISS" | "LEADER" | "EIP-AGRI";

export interface Barrier {
  id: string;
  actionId: string;
  type: BarrierType;
  severity: number;
  urgency: number;
  description: string;
}

export interface RaciAssignment {
  actionId: string;
  responsible: string;
  accountable: string;
  consulted: string[];
  informed: string[];
}

export interface ActionItem {
  id: string;
  name: string;
  description: string;
  phase: Phase;
  capIndicators: string[];
  funding: FundingMechanism[];
  strategicThemes: string[];
  kpis: string[];
}

export interface DonorCommitment {
  actionId: string;
  committed: boolean;
  notes: string;
}
