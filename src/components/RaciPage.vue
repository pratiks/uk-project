<script setup lang="ts">
import { computed, ref } from "vue";
import { institutions } from "../lib/data";
import { actionsStore, raciStore } from "../lib/store";

const filterInstitution = ref("all");

const raciRows = computed(() =>
  actionsStore.value
    .map((action) => {
      const assignment = raciStore.value.find((item) => item.actionId === action.id);
      return {
        action,
        assignment
      };
    })
    .filter((row) => {
      if (filterInstitution.value === "all") return true;
      const assignment = row.assignment;
      if (!assignment) return false;
      return (
        assignment.responsible === filterInstitution.value ||
        assignment.accountable === filterInstitution.value ||
        assignment.consulted.includes(filterInstitution.value) ||
        assignment.informed.includes(filterInstitution.value)
      );
    })
);
</script>

<template>
  <v-container class="py-6" fluid>
    <v-row>
      <v-col cols="12" md="4">
        <v-card class="chart-panel">
          <div class="section-title">Filter by Institution</div>
          <v-select
            v-model="filterInstitution"
            :items="['all', ...institutions]"
            label="Institution"
            variant="outlined"
            density="comfortable"
            class="mt-3"
          ></v-select>
          <div class="section-title mt-6">Ownership Distribution</div>
          <v-list density="compact" class="mt-2">
            <v-list-item v-for="item in institutions" :key="item">
              <v-list-item-title>{{ item }}</v-list-item-title>
              <v-list-item-subtitle>
                {{ raciStore.filter((assignment) => assignment.responsible === item).length }} responsible roles
              </v-list-item-subtitle>
            </v-list-item>
          </v-list>
        </v-card>
      </v-col>
      <v-col cols="12" md="8">
        <v-card class="chart-panel">
          <div class="section-title">RACI Matrix</div>
          <v-table density="comfortable" class="mt-3">
            <thead>
              <tr>
                <th>Action</th>
                <th>Responsible</th>
                <th>Accountable</th>
                <th>Consulted</th>
                <th>Informed</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="row in raciRows" :key="row.action.id">
                <td>{{ row.action.name }}</td>
                <td>
                  <v-chip size="x-small" color="primary" variant="tonal">{{ row.assignment?.responsible }}</v-chip>
                </td>
                <td>
                  <v-chip size="x-small" color="secondary" variant="tonal">{{ row.assignment?.accountable }}</v-chip>
                </td>
                <td>{{ row.assignment?.consulted.join(", ") }}</td>
                <td>{{ row.assignment?.informed.join(", ") }}</td>
              </tr>
            </tbody>
          </v-table>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>
