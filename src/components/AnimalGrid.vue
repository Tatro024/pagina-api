<script setup>
import AnimalCard from "./AnimalCard.vue";

defineProps({
  animals: {
    type: Array,
    required: true,
  },
});
</script>

<template>
  <section class="animal-grid" aria-live="polite">
    <AnimalCard v-for="animal in animals" :key="animal.id" :animal="animal" />
  </section>
</template>
