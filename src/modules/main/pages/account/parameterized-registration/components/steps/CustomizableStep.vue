<template>
  <div>
    <div v-html="headContent" />

    <div class="q-mt-sm" v-for="field in fields" :key="field.name">
      <p class="input-label">{{ field.label }}</p>
      <template v-if="field.type === 'text' || field.type === 'textarea'">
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
      <template v-else-if="field.type === 'select'">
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
      <template v-else-if="field.type === 'checkbox'">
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
          v-html="'Seleciona ao menos uma opção.'"
        />
      </template>
    </div>
  </div>
  <FormActions
    @next-step="onNextStep"
    :show_previous="stepIndex == 0"
    @go-to-previous-step="onGoToPreviousStep"
  />
</template>

<script setup>
import { getCustomValidations } from "../../form-config/index";
import { ref, defineProps, defineEmits } from "vue";
import FormActions from "../FormActions.vue";

// Definindo as propriedades recebidas pelo componente
const props = defineProps({
  fields: Array,
  headContent: String,
  stepIndex: {
    type: Number,
    required: true,
  },
});

// Definindo os eventos emitidos pelo componente
const emit = defineEmits(["getPayload", "goToPreviousStep"]);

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

const onGoToPreviousStep = () => emit("goToPreviousStep");

// Função chamada ao prosseguir para o próximo passo
const onNextStep = () => {
  showErrors.value = !validateCheckboxes(); // Exibe mensagens de erro se a validação falhar
  if (validateCheckboxes()) emit("getPayload", formData.value);
};
</script>
