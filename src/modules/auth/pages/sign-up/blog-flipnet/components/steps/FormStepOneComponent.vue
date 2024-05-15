<template>
  <div class="q-gutter-md">
    <div v-for="(field, index) in stepOneFields" :key="index">
      <FormInputComponent
        :stepInput="field"
        @inputChange="(value) => handleInputChange(value, index)"
      />
    </div>
    <div>
      <q-checkbox
        v-model="optIn"
        label="Autorizo o uso do meu email e celular para comunicados."
        color="pink-4"
      />
      <q-checkbox
        v-model="terms"
        label="Concordo com os termos de uso."
        color="pink-4"
      />
    </div>
    {{ stepOneFields }}
  </div>
</template>

<script setup>
import { getFormFieldsByStep } from "../form-config/index.js";
import FormInputComponent from "../FormInputComponent.vue";
import { ref } from "vue";

const stepOneFields = ref(getFormFieldsByStep(1).fields);
const optIn = ref(true);
const terms = ref(true);

function handleInputChange(newValue, index) {
  stepOneFields.value[index].value = newValue.value;
}
</script>
