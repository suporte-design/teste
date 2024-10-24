<template>
  <div class="form-step form-step-three">
    <div class="q-gutter-md">
      <div :key="index" v-for="(field, index) in stepFields">
        <FormInputComponent
          :stepInput="field"
          @inputChange="(value) => handleInputChange(value, index)"
        />
      </div>
    </div>
    <FormActionsComponent
    :step="3"
    class="form-actions"
    @return-form="handleReturn"
    @next-step="handleStepData"
    :btnSubmitIsLoading="btnSubmitIsLoading"
  />
  </div>
</template>

<script setup>
import { ref, defineEmits, defineProps, watch } from "vue";
import { formatData, getFormFieldsByStep } from "../form-config/index.js";
import FormActionsComponent from "../FormActionsComponent.vue";
import FormInputComponent from "../FormInputComponent.vue";

const emit = defineEmits(["save-form", "return-form"]);

const props = defineProps({
  refForm: {
    type: Object,
    required: true
  },
  buttonSubmitIsLoading: {
    type: Boolean,
    required: true
  }
})

const stepFields = ref(getFormFieldsByStep(3).fields);
const btnSubmitIsLoading = ref(false)

watch(() => props.buttonSubmitIsLoading, (newValue) => {
  btnSubmitIsLoading.value = newValue
})

async function handleStepData() {
  
  btnSubmitIsLoading.value = true

  try {
    const output = await props.refForm.validate();

    if ( !output ) throw new Error("Houve um erro ao avançar para a próxima etapa");

    const formattedData = formatData(stepFields.value);
    emit("save-form", formattedData);

  } catch (error) {
    console.log(error.message)
  } finally {
    btnSubmitIsLoading.value = false
  }
}

function handleInputChange(newValue, index) {
  stepFields.value[index].value = newValue.value;
}

function handleReturn() {
  emit("return-form");
}
</script>
