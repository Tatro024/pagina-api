<script setup>
defineProps({
  animal: {
    type: Object,
    required: true,
  },
});
</script>

<template>
  <article class="animal-card">
    <img class="animal-card__image" :src="animal.imageUrl" :alt="`Imagen de ${animal.name}`" loading="lazy" />
    <div class="animal-card__body">
      <h3 class="animal-card__title">{{ animal.name }}</h3>
      <p class="animal-card__meta"><strong>Origen:</strong> {{ animal.origin }}</p>
      <p class="animal-card__desc"><strong>Descripción:</strong> {{ animal.description }}</p>
    </div>
  </article>
</template>
