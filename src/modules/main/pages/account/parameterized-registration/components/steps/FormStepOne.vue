<template>
  <div class="q-mb-md">
    <p class="input-label">{{ formFields.label }}</p>
  </div>
  <div class="row q-col-gutter-sm" v-if="!in_request_zip_code">
    <div
      class="q-mt-sm"
      :class="field.class"
      v-for="(field, index) in formFields.fields"
      :key="index + 'awds'"
    >
      <FormInputComponent
        :stepInput="field"
        v-if="field.type !== 'select'"
        @inputChange="(value) => handleInputChange(value, index)"
      />
      <div v-if="field.type === 'select'">
        <p class="input-label">{{ field.label }}</p>
        <q-select
          dense
          filled
          clearable
          :options="field.options"
          v-model="field.value"
          :rules="field.rules"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { getFormFieldsByStep, promisseFields } from "../../form-config/index";
import FormInputComponent from "../FormInputComponent.vue";
import { validateCep } from "validations-br";
import cepPromise from "cep-promise";
import { ref, watch } from "vue";

const in_request_zip_code = ref(false),
  formFields = ref(getFormFieldsByStep(1));

function handleInputChange(newValue, index) {
  formFields.value.fields[index].value = newValue.value;
}

const onZipCodeChanged = (value) => {
  if (validateCep(value)) {
    // Mapeia a resposta do cepPromise para os campos do formulário
    const setFields = (response) => {
      for (const field of promisseFields) {
        const key = Object.keys(field),
          value = Object.values(field);

        const fieldIndex = formFields.value.fields.findIndex(
          (field) => field.name === value[0]
        );

        if (fieldIndex !== -1)
          handleInputChange({ value: response[key[0]] }, fieldIndex);
      }
    };

    in_request_zip_code.value = true;
    cepPromise(value.replace(/\D/g, ""), {})
      .then(setFields)
      .finally(() => (in_request_zip_code.value = false));
  }
};

watch(
  () => formFields.value.fields[0].value, // Observa o campo de CEP
  (newValue) => {
    onZipCodeChanged(newValue);
  }
);
</script>
