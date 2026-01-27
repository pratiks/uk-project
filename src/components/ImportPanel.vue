<script setup lang="ts">
import { ref } from "vue";
import { importWorkbook, exportDatasetCsv } from "../lib/importer";
import { actionsStore, barriersStore, raciStore, setImportedData, resetToDefaults } from "../lib/store";

const selectedFile = ref<File | null>(null);
const errors = ref<string[]>([]);
const status = ref("");
const loading = ref(false);

async function handleImport() {
  if (!selectedFile.value) return;
  loading.value = true;
  status.value = "";
  errors.value = [];
  try {
    const allowPartial = selectedFile.value.name.toLowerCase().endsWith(".csv");
    const result = await importWorkbook(selectedFile.value, allowPartial);
    if (result.errors.length) {
      errors.value = result.errors;
      status.value = "Validation failed";
    } else if (result.data) {
      const payload = result.data.barriers.length
        ? result.data
        : {
            actions: result.data.actions,
            barriers: barriersStore.value,
            raci: raciStore.value
          };
      setImportedData(payload);
      status.value = "Dataset imported successfully";
    }
  } catch (error) {
    errors.value = ["Unable to read file. Ensure it is a valid CSV or XLSX file."];
  } finally {
    loading.value = false;
  }
}

function exportDataset() {
  exportDatasetCsv({
    actions: actionsStore.value,
    barriers: barriersStore.value,
    raci: raciStore.value
  });
}
</script>

<template>
  <v-card class="chart-panel">
    <div class="section-title">Data Import & Validation</div>
    <div class="text-body-2 mt-2">
      Upload an Excel workbook with sheets named <strong>Actions</strong>, <strong>Barriers</strong>, and <strong>RACI</strong>.
      CSV files are accepted for Actions-only updates (barriers/RACI remain unchanged).
    </div>
    <v-file-input
      v-model="selectedFile"
      label="Upload CSV/XLSX"
      accept=".csv,.xlsx"
      prepend-icon="mdi-upload"
      variant="outlined"
      density="comfortable"
      class="mt-4"
    />
    <div class="d-flex flex-wrap" style="gap: 12px;">
      <v-btn color="primary" :loading="loading" @click="handleImport">Validate & Import</v-btn>
      <v-btn variant="tonal" @click="exportDataset">Export current dataset</v-btn>
      <v-btn variant="text" @click="resetToDefaults">Reset to MVP sample</v-btn>
    </div>

    <v-alert v-if="status" :type="errors.length ? 'error' : 'success'" variant="tonal" class="mt-4">
      {{ status }}
    </v-alert>
    <v-alert v-if="errors.length" type="error" variant="tonal" class="mt-3">
      <div class="font-weight-medium">Validation errors</div>
      <ul>
        <li v-for="error in errors" :key="error">{{ error }}</li>
      </ul>
    </v-alert>
  </v-card>
</template>
