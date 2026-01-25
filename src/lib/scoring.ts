import type { ActionItem, Barrier, FundingMechanism } from "./types";

export const phaseLabels: Record<string, string> = {
  Phase1_2030: "Phase 1 (≤2030)",
  Phase2_2040: "Phase 2 (2031–2040)",
  Phase3_2055: "Phase 3 (2041–2055)"
};

export function capScore(action: ActionItem): number {
  const indicatorScore = action.capIndicators.length >= 3 ? 40 : action.capIndicators.length === 2 ? 25 : action.capIndicators.length === 1 ? 10 : 0;
  const fundingScore = action.funding.length >= 2 ? 20 : action.funding.length === 1 ? 10 : 0;
  const themeScore = action.strategicThemes.length >= 2 ? 20 : action.strategicThemes.length === 1 ? 10 : 0;
  const kpiScore = action.kpis.length > 0 ? 20 : 0;
  return indicatorScore + fundingScore + themeScore + kpiScore;
}

export function capBreakdown(action: ActionItem) {
  return {
    indicators: action.capIndicators.length >= 3 ? 40 : action.capIndicators.length === 2 ? 25 : action.capIndicators.length === 1 ? 10 : 0,
    funding: action.funding.length >= 2 ? 20 : action.funding.length === 1 ? 10 : 0,
    themes: action.strategicThemes.length >= 2 ? 20 : action.strategicThemes.length === 1 ? 10 : 0,
    kpis: action.kpis.length > 0 ? 20 : 0
  };
}

export function riskScore(actionId: string, barriers: Barrier[]): number {
  const list = barriers.filter((barrier) => barrier.actionId === actionId);
  if (!list.length) return 0;
  const avgSeverity = list.reduce((sum, b) => sum + b.severity, 0) / list.length;
  const avgUrgency = list.reduce((sum, b) => sum + b.urgency, 0) / list.length;
  return Number(((avgSeverity * avgUrgency) / 5).toFixed(2));
}

export function fundingLabel(funding: FundingMechanism[]) {
  return funding.length ? funding.join(", ") : "Not eligible";
}
