<template>
  <q-card class="form">
    <FormTopComponent :step="step" />
    <q-form @submit="onSubmit" greedy>
      <q-card-section>
        <FormStepOneComponent />
      </q-card-section>
      <div class="q-ml-md q-mr-md">
        <q-btn
          flat
          class="bg-pink-4 text-white full-width default-rounded"
          label="Próximo"
          type="submit"
        />
      </div>
    </q-form>
  </q-card>
</template>

<script setup>
import FormStepOneComponent from "./steps/FormStepOneComponent.vue";
import FormTopComponent from "./FormTopComponent.vue";
import { ref } from "vue";

const step = ref(1);

function onSubmit() {}
</script>

<style lang="scss" scoped>
.form {
  border-radius: 20px;
  padding-bottom: 20px;
}
</style>
