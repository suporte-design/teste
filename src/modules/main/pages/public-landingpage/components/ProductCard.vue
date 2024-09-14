<template>
  <q-card
    class="card full-height"
    flat
    bordered
    @mouseover="hover = true"
    @mouseleave="hover = false"
  >
    <q-img :src="data.origin_link_image" />

    <q-card-section>
      <div class="q-mt-sm q-mb-xs card-title" v-html="data.name" />
      <div
        class="text-caption text-grey text-justify description"
        v-html="data.description"
      />
      <!-- Botão que aparece ao passar o mouse -->
      <q-btn
        v-if="hover"
        :label="$t('global.buy')"
        color="black"
        class="hover-button"
        @click="handleClick"
      />
    </q-card-section>
  </q-card>
</template>

<script setup>
import { defineProps, ref } from "vue";
import { useRoute } from "vue-router";

const hover = ref(false),
  route = useRoute(),
  unfluSlug = route.params.childSlug;

const props = defineProps({
  data: {
    type: Object,
    required: true,
  },
});

const handleClick = () =>
  window.open(
    props.data.original_link +
      `?utm_source=flipnet&utm_medium=influencer&utm_content=${unfluSlug}&utm_campaign=${unfluSlug}`,
    "_blank"
  );
</script>

<style lang="scss" scoped>
.card {
  cursor: pointer;
  position: relative;
  overflow: hidden;
}

.card-title {
  font-size: 16px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.description {
  display: -webkit-box;
  -webkit-line-clamp: 4;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.hover-button {
  position: absolute;
  bottom: 10px;
  left: 10px;
  width: calc(100% - 20px); /* Full width with margin on left and right */
  margin: 0 auto;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.card:hover {
  scale: 1.02;
  transition: 0.5s;
  box-shadow: 10px 10px 10px rgba(0, 0, 0, 0.2);
}

.card:hover .hover-button {
  opacity: 1;
}
</style>
