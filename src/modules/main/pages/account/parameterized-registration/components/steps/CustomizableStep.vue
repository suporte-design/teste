<template>
  <div>
    <div v-html="headContent" />
    <div class="q-mt-sm" v-for="field in fields" :key="field.name">
      <template v-if="field.type === 'text' || field.type === 'textarea'">
        <p class="input-label">{{ field.label }}</p>
        <q-input
          dense
          filled
          clearable
          :type="field.type"
          lazy-rules="ondemand"
          v-model="formData[field.name]"
          :rules="
            getCustomValidations(field.validations, field.label, field.type)
          "
        />
      </template>

      <template v-if="field.type === 'select'">
        <p class="input-label">{{ field.label }}</p>
        <q-select
          dense
          filled
          clearable
          :options="field.options"
          v-model="formData[field.name]"
          :rules="
            getCustomValidations(field.validations, field.label, field.type)
          "
        />
      </template>

      <!-- Template para checkbox (q-option-group) -->
      <template v-if="field.type === 'checkbox'">
        <p class="input-label">{{ field.label }}</p>
        <q-option-group
          v-model="formData[field.name]"
          :options="field.options"
          type="checkbox"
          color="black"
          :rules="
            getCustomValidations(field.validations, field.label, 'checkbox')
          "
        />
        <div
          v-if="!formData[field.name].length && showErrors"
          class="q-pa-md bg-red-2 q-mt-sm q-mb-md"
        >
          Seleciona ao menos uma opção.
        </div>
      </template>
    </div>
  </div>
  <FormActions @next-step="onNextStep" />
</template>

<script setup>
import { getCustomValidations } from "../../form-config/index";
import { ref, defineProps, defineEmits } from "vue";
import FormActions from "../FormActions.vue";

// Definindo as propriedades recebidas pelo componente
const props = defineProps({
  fields: Array,
  headContent: String,
});

// Definindo os eventos emitidos pelo componente
const emit = defineEmits(["getPayload"]);

// Estado local para armazenar os dados do formulário
const formData = ref({});
const showErrors = ref(false);

// Inicializa o formData para que o campo checkbox seja um array
const initializeFormData = (fields) => {
  fields.forEach((field) => {
    if (field.type === "checkbox") {
      formData.value[field.name] = []; // Inicializa como array para armazenar múltiplos valores
    }
  });
};

// Chama a função de inicialização ao montar o componente
initializeFormData(props.fields);

// Função para validar se todos os checkboxes possuem ao menos um valor selecionado
const validateCheckboxes = () => {
  return props.fields.every((field) => {
    if (field.type === "checkbox") {
      return formData.value[field.name].length > 0; // Verifica se o checkbox tem pelo menos uma opção selecionada
    }
    return true; // Outros campos são considerados válidos por padrão
  });
};

// Função chamada ao prosseguir para o próximo passo
const onNextStep = () => {
  showErrors.value = !validateCheckboxes(); // Exibe mensagens de erro se a validação falhar

  if (validateCheckboxes()) {
    emit("getPayload", formData.value);
  }
};
</script>
