<template>
  <template v-if="partner.pf_pj == 'PF'">
    <div class="q-mb-md text-justify" v-html="formFields.label" />
    <div class="row q-col-gutter-sm" v-if="!in_request">
      <div
        class="q-mt-sm"
        :class="field.class"
        v-for="(field, index) in formFields.fields"
        :key="index + '_salt'"
      >
        <div v-if="field.type !== 'select'">
          <FormInputComponent
            :stepInput="field"
            @inputChange="(value) => handleInputChange(value, index)"
          />
        </div>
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
          <p
            class="input-caption q-mt-sm text-justify"
            v-if="field.caption"
            v-html="field.caption"
          />
        </div>
      </div>
    </div>
  </template>
  <FormActions @next-step="onNextStep" />
</template>

<script setup>
import {
  getFormFieldsByStep,
  fillingInPreviousData,
  formatData,
} from "../../form-config/index";
import FormActions from "../FormActions.vue";
import FormInputComponent from "../FormInputComponent.vue";
import { ref, defineProps, onMounted, defineEmits } from "vue";

const emit = defineEmits(["getPayload"]);

const props = defineProps({
  partner: {
    type: Object,
    required: true,
  },
  step: {
    type: String,
    required: true,
  },
});

const in_request = ref(false);
const formFields = ref(getFormFieldsByStep(props.step) || {});

function handleInputChange(newValue, index) {
  formFields.value.fields[index].value = newValue.value;
}

const onNextStep = () =>
  emit("getPayload", formatData(formFields.value.fields));

onMounted(() => {
  in_request.value = true;
  setTimeout(() => {
    formFields.value.fields = fillingInPreviousData(props.partner, props.step);
    in_request.value = false;
  }, 200);
});
</script>

<style lang="scss" scoped>
.invalid_zip_code {
  color: rgb(197, 2, 2);
  margin-top: -14px !important;
  margin-left: 12px;
  position: absolute;
  font-size: 8pt;
}
</style>
