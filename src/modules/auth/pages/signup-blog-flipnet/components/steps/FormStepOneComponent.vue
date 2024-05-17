<template>
  <div class="q-gutter-md">
    <div v-for="(field, index) in stepFields" :key="index">
      <FormInputComponent
        :stepInput="field"
        @inputChange="(value) => handleInputChange(value, index)"
      />
    </div>
    <div>
      <q-checkbox v-model="optIn" :label="$t('signup.opt_in')" color="pink-4" />
      <q-checkbox
        v-model="terms"
        :label="$t('signup.use_terms')"
        color="pink-4"
      />
      <p
        style="font-size: 8pt"
        class="text-justify q-mt-sm"
        v-html="$t('signup.help_message')"
      />
    </div>
    <div>
      <q-btn
        flat
        type="submit"
        label="Próximo"
        @click="handleStepData"
        icon-right="arrow_forward"
        class="bg-pink-4 text-white full-width default-rounded"
      />
    </div>
  </div>
</template>

<script setup>
import { getFormFieldsByStep, formatData } from "../form-config/index.js";
import FormInputComponent from "../FormInputComponent.vue";
import { notifyError } from "@/shared/helpers/notify";
import { ref, defineEmits } from "vue";

const emit = defineEmits(["save-form"]);

const stepFields = ref(getFormFieldsByStep(1).fields);
const optIn = ref(true);
const terms = ref(true);

function handleStepData() {
  if (!optIn.value || !terms.value) {
    notifyError("Concorde com os termos.");
    return;
  }

  const formattedData = formatData(stepFields.value);

  const data = {
    ...formattedData,
    opt_in: optIn.value,
  };

  emit("save-form", data);
}

function handleInputChange(newValue, index) {
  stepFields.value[index].value = newValue.value;
}
</script>
