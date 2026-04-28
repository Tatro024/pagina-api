<script setup>
import { onMounted, ref } from "vue";
import AnimalGrid from "./components/AnimalGrid.vue";
import { fetchAllAnimals } from "./services/animalApi";

const animals = ref([]);
const loading = ref(false);
const error = ref("");

async function loadAll() {
  loading.value = true;
  error.value = "";

  try {
    animals.value = await fetchAllAnimals(25);
  } catch (err) {
    error.value = err instanceof Error ? err.message : "Ocurrió un error inesperado";
  } finally {
    loading.value = false;
  }
}

onMounted(() => {
  loadAll();
});
</script>

<template>
  <main class="app-container">
    <header class="app-header">
      <h1>Cat Explorer</h1>
      <p>Razas de gatos con imagen, origen y descripción.</p>
    </header>

    <p v-if="error" class="status status--error">{{ error }}</p>
    <p v-else-if="loading && !animals.length" class="status">Cargando razas...</p>
    <p v-else-if="!animals.length" class="status">No hay razas para mostrar.</p>

    <AnimalGrid v-else :animals="animals" />
  </main>
</template>
