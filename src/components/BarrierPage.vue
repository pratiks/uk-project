<script setup lang="ts">
import { computed, ref } from "vue";
import { actionsStore, barriersStore } from "../lib/store";
import { riskScore } from "../lib/scoring";
import type { BarrierType } from "../lib/types";

const filterType = ref<BarrierType | "all">("all");

const rankedActions = computed(() =>
  actionsStore.value
    .map((action) => ({
      ...action,
      riskScore: riskScore(action.id, barriersStore.value)
    }))
    .filter((action) => {
      if (filterType.value === "all") return true;
      return barriersStore.value.some((barrier) => barrier.actionId === action.id && barrier.type === filterType.value);
    })
    .sort((a, b) => b.riskScore - a.riskScore)
);

const hotspots = computed(() => rankedActions.value.slice(0, 5));

const bubblePoints = computed(() => {
  return actionsStore.value.map((action) => {
    const actionBarriers = barriersStore.value.filter((barrier) => barrier.actionId === action.id);
    const divisor = actionBarriers.length || 1;
    const avgSeverity = actionBarriers.reduce((sum, b) => sum + b.severity, 0) / divisor;
    const avgUrgency = actionBarriers.reduce((sum, b) => sum + b.urgency, 0) / divisor;
    return {
      action,
      severity: avgSeverity,
      urgency: avgUrgency,
      offsetX: Math.min(4, Math.max(0, Math.round(avgUrgency) - 1)),
      offsetY: Math.min(4, Math.max(0, 5 - Math.round(avgSeverity)))
    };
  });
});
</script>

<template>
  <v-container class="py-6" fluid>
    <v-row>
      <v-col cols="12" md="8">
        <v-card class="chart-panel">
          <div class="section-title">Barrier Severity vs Urgency</div>
          <div class="heatmap-grid mt-4">
            <div v-for="cell in 25" :key="cell" class="heatmap-cell"></div>
            <div
              v-for="(point, index) in bubblePoints"
              :key="point.action.id"
              class="heatmap-bubble"
              :style="{
                left: `calc(${(point.offsetX * 20) + 10}% - 9px)`,
                top: `calc(${(point.offsetY * 20) + 10}% - 9px)`
              }"
              :title="`${point.action.name} (S:${point.severity.toFixed(1)}, U:${point.urgency.toFixed(1)})`"
            ></div>
          </div>
          <div class="text-caption mt-3">X-axis: Urgency (1–5) →, Y-axis: Severity (5–1) ↓</div>
        </v-card>
      </v-col>
      <v-col cols="12" md="4">
        <v-card class="chart-panel">
          <div class="section-title">Filter Barriers</div>
          <v-select
            v-model="filterType"
            :items="['all', 'policy', 'financial', 'institutional', 'technical']"
            label="Barrier Type"
            variant="outlined"
            density="comfortable"
            class="mt-3"
          ></v-select>
          <div class="section-title mt-6">Barrier Hotspots</div>
          <v-list class="mt-2" density="compact">
            <v-list-item v-for="action in hotspots" :key="action.id">
              <v-list-item-title>{{ action.name }}</v-list-item-title>
              <v-list-item-subtitle>Risk score: {{ action.riskScore }}</v-list-item-subtitle>
            </v-list-item>
          </v-list>
        </v-card>
      </v-col>
    </v-row>

    <v-row class="mt-6">
      <v-col cols="12">
        <v-card class="chart-panel">
          <div class="section-title">Ranked Actions by Risk</div>
          <v-table density="comfortable" class="mt-3">
            <thead>
              <tr>
                <th>Rank</th>
                <th>Action</th>
                <th>Risk Score</th>
                <th>Top Barrier</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(action, index) in rankedActions" :key="action.id">
                <td>{{ index + 1 }}</td>
                <td>{{ action.name }}</td>
                <td>{{ action.riskScore }}</td>
                <td>{{ barriersStore.find((barrier) => barrier.actionId === action.id)?.description }}</td>
              </tr>
            </tbody>
          </v-table>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>
