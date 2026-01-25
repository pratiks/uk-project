<script setup lang="ts">
import { ref } from "vue";
import OverviewPage from "./components/OverviewPage.vue";
import BarrierPage from "./components/BarrierPage.vue";
import CapAlignmentPage from "./components/CapAlignmentPage.vue";
import RaciPage from "./components/RaciPage.vue";
import RoadmapPage from "./components/RoadmapPage.vue";
import FundingPage from "./components/FundingPage.vue";

const tab = ref(0);

const tabs = [
  { title: "Overview", icon: "mdi-view-dashboard" },
  { title: "Barrier Prioritization", icon: "mdi-alert-circle-outline" },
  { title: "CAP Alignment", icon: "mdi-chart-bar" },
  { title: "Institutional Ownership", icon: "mdi-account-group" },
  { title: "Implementation Roadmap", icon: "mdi-timeline" },
  { title: "CAP Funding", icon: "mdi-cash-multiple" }
];
</script>

<template>
  <v-app class="app-shell">
    <v-app-bar flat color="surface">
      <v-container class="d-flex align-center" fluid>
        <v-icon size="28" color="primary">mdi-leaf</v-icon>
        <div class="ml-3">
          <div class="text-subtitle-1 font-weight-bold">Ukraine CAP Alignment</div>
          <div class="text-caption text-medium-emphasis">Climate Adaptation Planning Dashboard</div>
        </div>
        <v-spacer></v-spacer>
        <v-chip color="primary" variant="tonal" size="small">MVP Spec · Jan 2026</v-chip>
      </v-container>
    </v-app-bar>

    <v-main>
      <v-container fluid class="py-4">
        <v-tabs v-model="tab" grow color="primary" align-tabs="center" class="mb-4">
          <v-tab v-for="item in tabs" :key="item.title">
            <v-icon start>{{ item.icon }}</v-icon>
            {{ item.title }}
          </v-tab>
        </v-tabs>

        <v-window v-model="tab" class="mb-6">
          <v-window-item>
            <OverviewPage />
          </v-window-item>
          <v-window-item>
            <BarrierPage />
          </v-window-item>
          <v-window-item>
            <CapAlignmentPage />
          </v-window-item>
          <v-window-item>
            <RaciPage />
          </v-window-item>
          <v-window-item>
            <RoadmapPage />
          </v-window-item>
          <v-window-item>
            <FundingPage />
          </v-window-item>
        </v-window>
      </v-container>
    </v-main>
  </v-app>
</template>
