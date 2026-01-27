<script setup lang="ts">
import { computed, ref } from "vue";
import { actionsStore, barriersStore } from "../lib/store";
import { capScore, phaseLabels, riskScore } from "../lib/scoring";
import type { Phase } from "../lib/types";

const selectedPhase = ref<Phase | "all">("all");

const phaseGroups = computed(() => {
  const grouped = {
    Phase1_2030: [] as typeof actionsStore.value,
    Phase2_2040: [] as typeof actionsStore.value,
    Phase3_2055: [] as typeof actionsStore.value
  };
  actionsStore.value.forEach((action) => {
    grouped[action.phase].push(action);
  });
  return grouped;
});

const summaryCards = computed(() => {
  return Object.entries(phaseGroups.value).map(([phase, items]) => {
    const avgScore = items.length ? Math.round(items.reduce((sum, item) => sum + capScore(item), 0) / items.length) : 0;
    return { phase, count: items.length, avgScore };
  });
});

const filteredPhases = computed(() => {
  if (selectedPhase.value === "all") return Object.keys(phaseGroups.value) as Phase[];
  return [selectedPhase.value];
});
</script>

<template>
  <v-container class="py-6" fluid>
    <v-row>
      <v-col cols="12" md="4">
        <v-select
          v-model="selectedPhase"
          :items="['all', 'Phase1_2030', 'Phase2_2040', 'Phase3_2055']"
          label="Phase"
          variant="outlined"
          density="comfortable"
        ></v-select>
      </v-col>
      <v-col cols="12" md="8">
        <v-row>
          <v-col v-for="card in summaryCards" :key="card.phase" cols="12" md="4">
            <v-card class="metric-card" color="surface">
              <v-card-text>
                <div class="section-title">{{ phaseLabels[card.phase] }}</div>
                <div class="text-h5 mt-2">{{ card.count }} actions</div>
                <div class="text-caption">Avg CAP score {{ card.avgScore }}</div>
              </v-card-text>
            </v-card>
          </v-col>
        </v-row>
      </v-col>
    </v-row>

    <v-row class="mt-6">
      <v-col cols="12">
        <v-card class="chart-panel">
          <div class="section-title">Phase-Based Implementation Roadmap</div>
          <div class="mt-4">
            <div v-for="phaseKey in filteredPhases" :key="phaseKey" class="timeline-band mb-4">
              <div class="text-subtitle-1 font-weight-medium mb-3">{{ phaseLabels[phaseKey] }}</div>
              <div
                v-for="action in phaseGroups[phaseKey]"
                :key="action.id"
                class="timeline-item"
                :class="{
                  phase2: action.phase === 'Phase2_2040',
                  phase3: action.phase === 'Phase3_2055'
                }"
              >
                <div class="d-flex justify-space-between align-center">
                  <div class="font-weight-medium">{{ action.name }}</div>
                  <v-chip size="x-small" color="primary" variant="tonal">CAP {{ capScore(action) }}</v-chip>
                </div>
                <div class="text-caption text-medium-emphasis mt-1">{{ action.description }}</div>
                <div class="text-caption mt-2">Risk score: {{ riskScore(action.id, barriersStore) }}</div>
              </div>
            </div>
          </div>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>
