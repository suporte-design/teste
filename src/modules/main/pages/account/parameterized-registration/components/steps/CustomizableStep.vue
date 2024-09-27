<template>
  <div>
    <div v-html="headContent" />
    <div class="q-mt-sm" v-for="field in fields" :key="field.name">
      <template v-if="field.type === 'text'">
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
          :type="field.type"
          lazy-rules="ondemand"
          :options="field.options"
          v-model="formData[field.name]"
          :rules="
            getCustomValidations(field.validations, field.label, field.type)
          "
        />
      </template>
    </div>
  </div>
  <FormActions @next-step="onNextStep" />
  <pre>{{ formData }}</pre>
</template>

<script setup>
import { getCustomValidations } from "../../form-config/index";
import { ref, defineProps, defineEmits } from "vue";
import FormActions from "../FormActions.vue";

defineProps({
  fields: Array,
  headContent: String,
});

const emit = defineEmits(["getPayload"]);
const formData = ref({
  field_10: "teste",
  field_11: {
    value: 2,
    label: "Value 2",
  },
});

const onNextStep = () => {
  emit("getPayload", formData.value);
};
</script>
