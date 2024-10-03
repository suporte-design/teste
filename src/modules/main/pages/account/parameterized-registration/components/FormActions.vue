<template>
  <hr class="q-mr-xs q-ml-xs q-mt-md" />

  <q-card-actions class="q-mt-md">
    <q-btn flat icon="logout" label="Sair" v-close-popup />
    <q-space />
    <q-btn flat type="submit" label="Voltar" @click="handleReturnStep" />
    <q-btn
      v-if="show_next"
      type="submit"
      color="black"
      label="Próximo"
      @click="handleNextStep"
    />
  </q-card-actions>
</template>

<script setup>
import { defineEmits, defineProps } from "vue";

defineProps({
  show_next: {
    type: Boolean,
    default: true,
  },
});

const emit = defineEmits(["next-step", "return-step"]);

function handleNextStep() {
  emit("next-step");
}

function handleReturnStep() {
  emit("return-step");
}
</script>
