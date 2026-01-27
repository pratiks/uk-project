<script setup lang="ts">
import { computed, ref } from "vue";
import { actionsStore, donorCommitmentsStore } from "../lib/store";
import type { FundingMechanism } from "../lib/types";

const mechanismFilter = ref<FundingMechanism | "all">("all");

const fundingRows = computed(() =>
  actionsStore.value
    .filter((action) => (mechanismFilter.value === "all" ? true : action.funding.includes(mechanismFilter.value)))
    .map((action) => ({
      ...action,
      commitment: donorCommitmentsStore.value.find((item) => item.actionId === action.id)
    }))
);

const unfunded = computed(() => fundingRows.value.filter((row) => row.commitment && !row.commitment.committed));
</script>

<template>
  <v-container class="py-6" fluid>
    <v-row>
      <v-col cols="12" md="4">
        <v-card class="chart-panel">
          <div class="section-title">Funding Mechanism Filter</div>
          <v-select
            v-model="mechanismFilter"
            :items="['all', 'EAFRD', 'EAGF', 'CRISS', 'LEADER', 'EIP-AGRI']"
            label="Mechanism"
            variant="outlined"
            density="comfortable"
            class="mt-3"
          ></v-select>
          <div class="section-title mt-6">Unfunded Actions</div>
          <v-list density="compact" class="mt-2">
            <v-list-item v-for="row in unfunded" :key="row.id">
              <v-list-item-title>{{ row.name }}</v-list-item-title>
              <v-list-item-subtitle>Needs donor commitment</v-list-item-subtitle>
            </v-list-item>
          </v-list>
        </v-card>
      </v-col>
      <v-col cols="12" md="8">
        <v-card class="chart-panel">
          <div class="section-title">Action to Funding Flow</div>
          <div class="mt-4">
            <div v-for="row in fundingRows" :key="row.id" class="sankey-row">
              <div>
                <div class="font-weight-medium">{{ row.name }}</div>
                <div class="text-caption text-medium-emphasis">{{ row.funding.join(", ") }}</div>
              </div>
              <div class="sankey-line"></div>
              <div>
                <v-chip v-for="fund in row.funding" :key="fund" size="x-small" color="secondary" variant="tonal" class="ma-1">
                  {{ fund }}
                </v-chip>
                <div class="text-caption mt-1">
                  {{ row.commitment?.committed ? "Committed" : "Gap" }} — {{ row.commitment?.notes }}
                </div>
              </div>
            </div>
          </div>
        </v-card>
      </v-col>
    </v-row>

    <v-row class="mt-6">
      <v-col cols="12">
        <v-card class="chart-panel">
          <div class="section-title">Funding Summary Matrix</div>
          <v-table density="comfortable" class="mt-3">
            <thead>
              <tr>
                <th>Action</th>
                <th>Funding Mechanisms</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="row in fundingRows" :key="row.id">
                <td>{{ row.name }}</td>
                <td>{{ row.funding.join(", ") }}</td>
                <td>
                  <v-chip size="x-small" :color="row.commitment?.committed ? 'success' : 'warning'" variant="tonal">
                    {{ row.commitment?.committed ? "Funded" : "Unfunded" }}
                  </v-chip>
                </td>
              </tr>
            </tbody>
          </v-table>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>
