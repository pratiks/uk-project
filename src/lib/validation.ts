import type { ActionItem, Barrier, RaciAssignment } from "./types";

const requiredActionFields = [
  "action_id",
  "action_name",
  "phase",
  "CAP_indicators"
];

const phaseMap: Record<string, ActionItem["phase"]> = {
  Phase1_2030: "Phase1_2030",
  Phase2_2040: "Phase2_2040",
  Phase3_2055: "Phase3_2055",
  "Phase 1": "Phase1_2030",
  "Phase 2": "Phase2_2040",
  "Phase 3": "Phase3_2055",
  "Phase 1 (≤2030)": "Phase1_2030",
  "Phase 2 (2031–2040)": "Phase2_2040",
  "Phase 3 (2041–2055)": "Phase3_2055"
};

function normalizeList(value: string) {
  if (!value) return [];
  return value
    .split(/[,;]+/)
    .map((item) => item.trim())
    .filter(Boolean);
}

export function normalizeActionRow(row: Record<string, string>): ActionItem {
  const phase = phaseMap[row.phase] ?? row.phase;
  return {
    id: row.action_id?.trim() || row.actionId?.trim() || "",
    name: row.action_name?.trim() || row.actionName?.trim() || "",
    description: row.description?.trim() || "",
    phase: phase as ActionItem["phase"],
    capIndicators: normalizeList(row.CAP_indicators || row.cap_indicators || row.capIndicators || ""),
    funding: normalizeList(row.funding_mechanisms || row.funding || "") as ActionItem["funding"],
    strategicThemes: normalizeList(row.strategic_themes || row.themes || ""),
    kpis: normalizeList(row.kpis || row.kpi || "")
  };
}

export function normalizeBarrierRow(row: Record<string, string>): Barrier {
  return {
    id: row.barrier_id?.trim() || row.barrierId?.trim() || "",
    actionId: row.action_id?.trim() || row.actionId?.trim() || "",
    type: (row.barrier_type || row.type || "").trim() as Barrier["type"],
    severity: Number(row.severity || 0),
    urgency: Number(row.urgency || 0),
    description: row.description?.trim() || ""
  };
}

export function normalizeRaciRow(row: Record<string, string>): RaciAssignment {
  return {
    actionId: row.action_id?.trim() || row.actionId?.trim() || "",
    responsible: row.responsible?.trim() || "",
    accountable: row.accountable?.trim() || "",
    consulted: normalizeList(row.consulted || ""),
    informed: normalizeList(row.informed || "")
  };
}

export function validateDataset(
  data: {
    actions: ActionItem[];
    barriers: Barrier[];
    raci: RaciAssignment[];
  },
  options: { allowPartial: boolean } = { allowPartial: false }
) {
  const errors: string[] = [];

  data.actions.forEach((action, index) => {
    if (!action.id) errors.push(`Actions row ${index + 1}: missing action_id.`);
    if (!action.name) errors.push(`Actions row ${index + 1}: missing action_name.`);
    if (!action.phase) errors.push(`Actions row ${index + 1}: missing phase.`);
    if (!action.capIndicators.length) errors.push(`Actions row ${index + 1}: missing CAP_indicators.`);
  });

  const actionIds = new Set(data.actions.map((action) => action.id));

  data.barriers.forEach((barrier, index) => {
    if (!barrier.id) errors.push(`Barriers row ${index + 1}: missing barrier_id.`);
    if (!barrier.actionId) errors.push(`Barriers row ${index + 1}: missing action_id.`);
    if (!actionIds.has(barrier.actionId)) {
      errors.push(`Barriers row ${index + 1}: unknown action_id ${barrier.actionId}.`);
    }
    if (!barrier.type) errors.push(`Barriers row ${index + 1}: missing barrier_type.`);
    if (barrier.severity < 1 || barrier.severity > 5) {
      errors.push(`Barriers row ${index + 1}: severity must be 1-5.`);
    }
    if (barrier.urgency < 1 || barrier.urgency > 5) {
      errors.push(`Barriers row ${index + 1}: urgency must be 1-5.`);
    }
  });

  data.raci.forEach((assignment, index) => {
    if (!assignment.actionId) errors.push(`RACI row ${index + 1}: missing action_id.`);
    if (!actionIds.has(assignment.actionId)) {
      errors.push(`RACI row ${index + 1}: unknown action_id ${assignment.actionId}.`);
    }
    if (!assignment.responsible) errors.push(`RACI row ${index + 1}: missing responsible.`);
    if (!assignment.accountable) errors.push(`RACI row ${index + 1}: missing accountable.`);
  });

  if (!options.allowPartial) {
    if (!data.barriers.length) errors.push("No barrier rows found. Include a Barriers sheet.");
    if (!data.raci.length) errors.push("No RACI rows found. Include a RACI sheet.");
  }

  return errors;
}

export const actionTemplateHeaders = requiredActionFields.join(", ");
