<template>
    <div class="tabs">
        <q-tabs dense v-model="tab" inline-label outside-arrows mobile-arrows indicator-color="transparent"
            class="bg-transparent" active-color="black" v-if="$q.screen.width > 900">
            <q-tab 
              v-for="(menu, i) in data"
              @click="scrollTo(menu.title)" 
              :name="i" :label="menu.title" :key="i" 
              class="scroll-btn"
            />
        </q-tabs>
    </div>
</template>
<script setup>
import { defineProps } from 'vue';

defineProps({
  data: {
    type: Array,
    required: true,
  },
  scrollTo: Function
});
</script>
<style scoped>
.tabs {
    border-bottom: 1px solid #e8e8e8;
    border-top: 1px solid #e8e8e8;
    padding: 0.8rem 0px;
    background-color: #fff;
}

.tabs :deep(.q-tabs__content) {
  gap: 10px;
}

.q-tab {
  border-radius: 6px;
  transition: background-color 250ms ease;
  color: #3d4c5f;
  text-transform: initial;
}

.q-tab :deep(.q-tab__label) {
  font-size: clamp(12px, 3.5vw, 15.4px);
}

.q-tab:hover {
  background-color: #f8fafc;
  color: var(--primary-custom-color) !important;
}
</style>