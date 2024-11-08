<template>
    <div class="tabs">
        <q-tabs dense v-model="tab" inline-label outside-arrows mobile-arrows indicator-color="transparent"
            class="bg-transparent" active-color="black" v-if="$q.screen.width > 900">
            <q-tab :name="i" :label="menu.title" v-for="(menu, i) in data" :key="i" class="scroll-btn"
                @click="scrollTo(menu.title)" />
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
}

.tabs :deep(.q-tabs__content) {
  gap: 10px;
}

.q-tab {
  border-radius: 6px;
  transition: background-color 250ms ease;
}

.q-tab:hover {
  background-color: #f4f4f4;
  color: var(--primary-custom-color) !important;
}
</style>