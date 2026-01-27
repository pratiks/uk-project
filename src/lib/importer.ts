import * as XLSX from "xlsx";
import type { ActionItem, Barrier, RaciAssignment } from "./types";
import { normalizeActionRow, normalizeBarrierRow, normalizeRaciRow, validateDataset } from "./validation";

export interface ImportResult {
  data?: {
    actions: ActionItem[];
    barriers: Barrier[];
    raci: RaciAssignment[];
  };
  errors: string[];
}

function sheetToJson<T>(sheet: XLSX.WorkSheet): T[] {
  return XLSX.utils.sheet_to_json<T>(sheet, { defval: "" });
}

export async function importWorkbook(file: File, allowPartial = false): Promise<ImportResult> {
  const buffer = await file.arrayBuffer();
  const workbook = XLSX.read(buffer, { type: "array" });
  const actionsSheet = workbook.Sheets["Actions"] ?? workbook.Sheets[workbook.SheetNames[0]];
  const barriersSheet = workbook.Sheets["Barriers"];
  const raciSheet = workbook.Sheets["RACI"] ?? workbook.Sheets["Raci"];

  if (!actionsSheet) {
    return { errors: ["Missing Actions sheet or data."] };
  }

  const rawActions = sheetToJson<Record<string, string>>(actionsSheet);
  const rawBarriers = barriersSheet ? sheetToJson<Record<string, string>>(barriersSheet) : [];
  const rawRaci = raciSheet ? sheetToJson<Record<string, string>>(raciSheet) : [];

  const actions = rawActions.map(normalizeActionRow);
  const barriers = rawBarriers.map(normalizeBarrierRow);
  const raci = rawRaci.map(normalizeRaciRow);

  const errors = validateDataset({ actions, barriers, raci }, { allowPartial });
  if (errors.length) return { errors };

  return {
    data: { actions, barriers, raci },
    errors: []
  };
}

export function exportDatasetCsv(data: {
  actions: ActionItem[];
  barriers: Barrier[];
  raci: RaciAssignment[];
}) {
  const actionSheet = XLSX.utils.json_to_sheet(
    data.actions.map((action) => ({
      action_id: action.id,
      action_name: action.name,
      description: action.description,
      phase: action.phase,
      CAP_indicators: action.capIndicators.join("; "),
      funding_mechanisms: action.funding.join("; "),
      strategic_themes: action.strategicThemes.join("; "),
      kpis: action.kpis.join("; ")
    }))
  );

  const barrierSheet = XLSX.utils.json_to_sheet(
    data.barriers.map((barrier) => ({
      barrier_id: barrier.id,
      action_id: barrier.actionId,
      barrier_type: barrier.type,
      severity: barrier.severity,
      urgency: barrier.urgency,
      description: barrier.description
    }))
  );

  const raciSheet = XLSX.utils.json_to_sheet(
    data.raci.map((assignment) => ({
      action_id: assignment.actionId,
      responsible: assignment.responsible,
      accountable: assignment.accountable,
      consulted: assignment.consulted.join("; "),
      informed: assignment.informed.join("; ")
    }))
  );

  const downloads: Array<{ name: string; sheet: XLSX.WorkSheet }> = [
    { name: "actions.csv", sheet: actionSheet },
    { name: "barriers.csv", sheet: barrierSheet },
    { name: "raci.csv", sheet: raciSheet }
  ];

  downloads.forEach((file) => {
    const csv = XLSX.utils.sheet_to_csv(file.sheet);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = file.name;
    link.click();
    URL.revokeObjectURL(link.href);
  });
}
