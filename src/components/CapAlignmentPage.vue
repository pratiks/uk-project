<script setup lang="ts">
import { computed, ref } from "vue";
import { actionsStore } from "../lib/store";
import { capBreakdown, capScore } from "../lib/scoring";

const minScore = ref(0);
const maxScore = ref(100);
const selected = ref<string | null>(null);

const scoredActions = computed(() =>
  actionsStore.value
    .map((action) => ({
      ...action,
      capScore: capScore(action),
      breakdown: capBreakdown(action)
    }))
    .filter((action) => action.capScore >= minScore.value && action.capScore <= maxScore.value)
    .sort((a, b) => b.capScore - a.capScore)
);

const selectedAction = computed(() => scoredActions.value.find((action) => action.id === selected.value));
</script>

<template>
  <v-container class="py-6" fluid>
    <v-row>
      <v-col cols="12" md="4">
        <v-card class="chart-panel">
          <div class="section-title">Filter CAP Scores</div>
          <v-text-field v-model.number="minScore" label="Min score" type="number" variant="outlined" density="comfortable" class="mt-3" />
          <v-text-field v-model.number="maxScore" label="Max score" type="number" variant="outlined" density="comfortable" />
          <div class="section-title mt-6">CAP Score Bands</div>
          <v-chip class="ma-1" color="primary" variant="tonal">90-100: Highly aligned</v-chip>
          <v-chip class="ma-1" color="secondary" variant="tonal">70-89: CAP ready</v-chip>
          <v-chip class="ma-1" color="warning" variant="tonal"><70: Needs work</v-chip>
        </v-card>
      </v-col>
      <v-col cols="12" md="8">
        <v-card class="chart-panel">
          <div class="section-title">CAP Alignment Scores</div>
          <div class="mt-4">
            <div v-for="action in scoredActions" :key="action.id" class="mb-4">
              <div class="d-flex justify-space-between align-center">
                <div class="font-weight-medium">{{ action.name }}</div>
                <div class="text-caption">{{ action.capScore }}</div>
              </div>
              <div class="chart-bar" :style="{ width: action.capScore + '%'}"></div>
              <v-btn size="x-small" variant="text" class="mt-1" @click="selected = action.id">View breakdown</v-btn>
            </div>
          </div>
        </v-card>
      </v-col>
    </v-row>

    <v-dialog v-model="selected" width="520">
      <v-card v-if="selectedAction">
        <v-card-title>{{ selectedAction.name }}</v-card-title>
        <v-card-text>
          <div class="section-title">Score Breakdown</div>
          <v-list density="compact" class="mt-2">
            <v-list-item>Indicator mapping: {{ selectedAction.breakdown.indicators }} pts</v-list-item>
            <v-list-item>Funding eligibility: {{ selectedAction.breakdown.funding }} pts</v-list-item>
            <v-list-item>Strategic themes: {{ selectedAction.breakdown.themes }} pts</v-list-item>
            <v-list-item>KPIs: {{ selectedAction.breakdown.kpis }} pts</v-list-item>
          </v-list>
          <div class="section-title mt-4">CAP Indicators</div>
          <v-chip v-for="indicator in selectedAction.capIndicators" :key="indicator" class="ma-1" color="info" variant="tonal">{{ indicator }}</v-chip>
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn variant="text" @click="selected = null">Close</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-container>
</template>
