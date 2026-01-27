<script setup lang="ts">
import { computed, ref } from "vue";
import { actionsStore, barriersStore, raciStore } from "../lib/store";
import { capScore, phaseLabels, riskScore } from "../lib/scoring";
import type { BarrierType, Phase } from "../lib/types";
import ImportPanel from "./ImportPanel.vue";

const phaseFilter = ref<Phase | "all">("all");
const barrierFilter = ref<BarrierType | "all">("all");
const capMin = ref(0);
const capMax = ref(100);

const actionRows = computed(() =>
  actionsStore.value
    .map((action) => ({
      ...action,
      capScore: capScore(action),
      riskScore: riskScore(action.id, barriersStore.value)
    }))
    .filter((action) => (phaseFilter.value === "all" ? true : action.phase === phaseFilter.value))
    .filter((action) => action.capScore >= capMin.value && action.capScore <= capMax.value)
    .filter((action) => {
      if (barrierFilter.value === "all") return true;
      return barriersStore.value.some((barrier) => barrier.actionId === action.id && barrier.type === barrierFilter.value);
    })
);

const avgCapScore = computed(() => {
  const values = actionRows.value.map((row) => row.capScore);
  if (!values.length) return 0;
  return Math.round(values.reduce((sum, value) => sum + value, 0) / values.length);
});

const highRiskCount = computed(() => actionRows.value.filter((row) => row.riskScore >= 3.5).length);
</script>

<template>
  <v-container class="py-6" fluid>
    <v-row>
      <v-col cols="12">
        <ImportPanel />
      </v-col>
    </v-row>
    <v-row>
      <v-col cols="12">
        <div class="hero-panel">
          <div class="d-flex flex-column flex-md-row align-center justify-space-between" style="gap: 16px;">
            <div>
              <div class="section-title">Ukraine CAP Alignment Planning Dashboard</div>
              <h1 class="text-h4 text-md-h3 mt-2">Food & Resource Security — MVP Overview</h1>
              <p class="text-body-1 mt-3" style="max-width: 640px;">
                Filter adaptation actions by phase, barrier type, and CAP readiness. This MVP reflects six validated actions and their
                alignment scores for EU integration discussions.
              </p>
              <div class="d-flex flex-wrap" style="gap: 10px;">
                <span class="tag">Phase 1 focus</span>
                <span class="tag">CAP Result Indicators</span>
                <span class="tag">Barrier risk scoring</span>
              </div>
            </div>
            <v-card class="metric-card" width="280">
              <v-card-text>
                <div class="section-title">MVP Readiness</div>
                <div class="text-h3 mt-2">78%</div>
                <div class="text-body-2">Validated actions with CAP scoring + barriers loaded.</div>
                <v-progress-linear class="mt-3" model-value="78" color="primary" height="8" rounded></v-progress-linear>
              </v-card-text>
            </v-card>
          </div>
        </div>
      </v-col>
    </v-row>

    <v-row class="mt-4">
      <v-col cols="12" md="4">
        <v-card class="metric-card" color="surface">
          <v-card-text>
            <div class="section-title">Total Actions</div>
            <div class="text-h4 mt-2">{{ actionRows.length }}</div>
            <div class="text-body-2">Out of 6 validated actions.</div>
          </v-card-text>
        </v-card>
      </v-col>
      <v-col cols="12" md="4">
        <v-card class="metric-card" color="surface">
          <v-card-text>
            <div class="section-title">Average CAP Score</div>
            <div class="text-h4 mt-2">{{ avgCapScore }}</div>
            <div class="text-body-2">Score range 0–100.</div>
          </v-card-text>
        </v-card>
      </v-col>
      <v-col cols="12" md="4">
        <v-card class="metric-card" color="surface">
          <v-card-text>
            <div class="section-title">High-Risk Barriers</div>
            <div class="text-h4 mt-2">{{ highRiskCount }}</div>
            <div class="text-body-2">Risk score ≥ 3.5.</div>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <v-row class="mt-6" dense>
      <v-col cols="12" md="4">
        <v-select
          v-model="phaseFilter"
          :items="['all', 'Phase1_2030', 'Phase2_2040', 'Phase3_2055']"
          label="Phase"
          variant="outlined"
          density="comfortable"
        ></v-select>
      </v-col>
      <v-col cols="12" md="4">
        <v-select
          v-model="barrierFilter"
          :items="['all', 'policy', 'financial', 'institutional', 'technical']"
          label="Barrier Type"
          variant="outlined"
          density="comfortable"
        ></v-select>
      </v-col>
      <v-col cols="12" md="4">
        <div class="d-flex align-center" style="gap: 12px;">
          <v-text-field v-model.number="capMin" label="CAP min" type="number" variant="outlined" density="comfortable" />
          <v-text-field v-model.number="capMax" label="CAP max" type="number" variant="outlined" density="comfortable" />
        </div>
      </v-col>
    </v-row>

    <v-row class="mt-4">
      <v-col cols="12">
        <v-card class="chart-panel">
          <div class="section-title">Action Portfolio</div>
          <v-table class="mt-3" density="comfortable">
            <thead>
              <tr>
                <th>Action</th>
                <th>Phase</th>
                <th>CAP Score</th>
                <th>Risk Score</th>
                <th>Responsible</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="action in actionRows" :key="action.id">
                <td>
                  <div class="font-weight-medium">{{ action.name }}</div>
                  <div class="text-caption text-medium-emphasis">{{ action.description }}</div>
                </td>
                <td>{{ phaseLabels[action.phase] }}</td>
                <td>
                  <div class="chart-bar" :style="{ width: action.capScore + '%'}"></div>
                  <div class="text-caption mt-1">{{ action.capScore }}</div>
                </td>
                <td>{{ action.riskScore }}</td>
                <td>{{ raciStore.find((row) => row.actionId === action.id)?.responsible || "—" }}</td>
              </tr>
            </tbody>
          </v-table>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>
