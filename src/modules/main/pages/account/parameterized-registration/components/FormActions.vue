<template>
  <hr class="q-mr-md q-ml-md q-mt-md" />
  <q-card-actions align="right">
    <q-btn flat icon="logout" label="Sair" v-close-popup />
    <q-btn
      type="submit"
      color="black"
      label="Próximo"
      @click="handleNextStep"
    />
  </q-card-actions>
</template>

<script setup>
import { defineEmits } from "vue";

const emit = defineEmits(["next-step"]);

function handleNextStep() {
  emit("next-step");
}
</script>
