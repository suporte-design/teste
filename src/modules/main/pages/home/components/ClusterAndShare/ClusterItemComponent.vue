<template>
  <q-img
    :class="{
      'next-cluster-img': type == 'next',
      'cluster-img': type == 'current',
    }"
    :src="icon"
  />
  <span class="text-weight-bold">{{ label }}</span>
  <div class="cluster-explain" v-html="explain" />
</template>

<script setup>
import { defineProps } from "vue";

defineProps({
  type: {
    type: String,
    default: "current",
  },
  icon: {
    type: String,
    required: true,
  },
  label: {
    type: String,
    required: true,
  },
  explain: {
    type: String,
    required: true,
  },
});
</script>

<style scoped lang="scss">
.cluster-img,
.next-cluster-img {
  width: 80px;
  height: 80px;
}

.next-cluster-img {
  filter: grayscale(100%);
}

.next-cluster-img:hover {
  filter: grayscale(0%);
  transition: 0.5s;
}

.cluster-explain {
  margin-top: 5px;
}

@media (max-width: 767px) {
  .cluster-explain {
    font-size: 15px;
  }
}
</style>
