<template>
  <q-card class="my-card" flat bordered>
    <q-img :src="product.origin_link_image" />

    <q-card-section>
      <div class="q-mt-sm q-mb-xs card-title" v-html="product.name" />
      <div
        class="text-caption text-grey text-justify description"
        v-html="product.description"
      />
    </q-card-section>
  </q-card>
</template>

<script setup>
import { defineProps } from "vue";

defineProps({
  product: {
    type: Object,
    required: true,
  },
});
</script>

<style lang="scss" scoped>
.card-title {
  text-align: justify;
  font-size: 16px;
  display: -webkit-box;
  -webkit-line-clamp: 2; /* Limita a 1 linha */
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.description {
  display: -webkit-box;
  -webkit-line-clamp: 4; /* Limita a 3 linhas */
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
