import { ref } from "vue";
import type { ActionItem, Barrier, DonorCommitment, RaciAssignment } from "./types";
import {
  defaultActions,
  defaultBarriers,
  defaultDonorCommitments,
  defaultRaciAssignments
} from "./data";

export const actionsStore = ref<ActionItem[]>([...defaultActions]);
export const barriersStore = ref<Barrier[]>([...defaultBarriers]);
export const raciStore = ref<RaciAssignment[]>([...defaultRaciAssignments]);
export const donorCommitmentsStore = ref<DonorCommitment[]>([...defaultDonorCommitments]);

export function resetToDefaults() {
  actionsStore.value = [...defaultActions];
  barriersStore.value = [...defaultBarriers];
  raciStore.value = [...defaultRaciAssignments];
  donorCommitmentsStore.value = [...defaultDonorCommitments];
}

export function setImportedData(payload: {
  actions: ActionItem[];
  barriers: Barrier[];
  raci: RaciAssignment[];
}) {
  actionsStore.value = payload.actions;
  barriersStore.value = payload.barriers;
  raciStore.value = payload.raci;
  donorCommitmentsStore.value = payload.actions.map((action) => ({
    actionId: action.id,
    committed: false,
    notes: "Imported dataset"
  }));
}
