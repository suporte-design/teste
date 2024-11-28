<template>
  <div class="item-media">
    <q-img
      :class="{
        'next-cluster-img': type == 'next',
        'cluster-img': type == 'current',
      }"
      :src="icon"
    />
  <span class="text-weight-bold">{{ label }}</span>
  </div>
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
.item-media {
  display: flex;
  justify-content: start;
  align-items: center;
  gap: 5px
}

.item-media .q-img {
  overflow: visible
}

.item-media .q-img :deep(img) {
  object-fit: contain !important;
  width: 45px;
  height: 45px;
}


.cluster-img,
.next-cluster-img {
  width: 45px;
  height: 45px;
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
  text-align: left;
}

@media (max-width: 767px) {
  .cluster-explain {
    font-size: 15px;
  }
}

@media (min-width: 768px) {
  .cluster-img,
  .next-cluster-img {
    width: 60px;
    height: 60px;
  }

  
  .item-media .q-img :deep(img) {
    object-fit: contain !important;
    width: 60px;
    height: 60px;
  }
}
</style>
