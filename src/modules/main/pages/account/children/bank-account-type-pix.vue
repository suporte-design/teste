<template>
  <Form
    ref="form_ref"
    class="q-gutter-md q-mt-lg"
    :initial-values="Object.assign({}, initialValues)"
    :validation-schema="schema"
    @submit="onSubmit"
  >
    <q-select
      @update:model-value="buildSchema"
      color="indigo-11"
      v-model="pix_selected"
      :options="pix_types"
      label="Tipo de Chave"
    >
      <template v-slot:prepend>
        <q-icon name="vpn_key" />
      </template>
    </q-select>
    <q-card-section class="justify-between form-inputs-content">
      <Field
        v-for="(structure, key) in structureForm"
        :key="key"
        :name="structure.name"
        v-slot="{ errorMessage, value, field }"
      >
        <q-input
          style="min-width: 100%"
          class="q-mb-sm"
          filled
          :disable="verifyPix(structure.name, structure.maxlength)"
          :dense="$q.platform.is.mobile"
          bottom-slots
          clearable
          :stack-label="structure['stack-label']"
          v-bind="field"
          :type="structure.type"
          :mask="structure.mask"
          :reverse-fill-mask="false"
          :debounce="structure.debounce || null"
          v-show="structure.name === pix_selected.name"
          :counter="!!structure.maxlength"
          :maxlength="structure.maxlength"
          :model-value="
            verifyPix(structure.name, structure.maxlength)
              ? pix_cpf_cnpj
              : value
          "
          :label="structure.label"
          :error-message="errorMessage"
          :error="!!errorMessage"
        >
          <template v-slot:before><q-icon :name="structure.icon"/></template>
        </q-input>
      </Field>
    </q-card-section>
    <q-card-section class="row q-mt-none q-pt-none">
      <q-btn
        color="grey"
        outline
        class="full-width bg-grey-10 q-mt-sm q-pa-sm q-pr-lg q-pl-lg"
        type="submit"
        :label="$t('login.recover.submit')"
        :loading="in_request"
        :disable="in_request"
      />
    </q-card-section>
  </Form>
</template>

<script>
import {
  labels,
  getStructure,
  build,
  getMappedFields,
} from "@/shared/form-presets";
import { createNamespacedHelpers } from "vuex-composition-helpers";
import { notifySuccess } from "@/shared/helpers/notify";
import { ref, reactive, nextTick, onMounted } from "vue";
import { useActions } from "vuex-composition-helpers";
import { getFieldsDefinitionsPix } from "./setup";
import { Field, Form } from "vee-validate";

import { getPartnerTypes } from "./setup";

const { useGetters } = createNamespacedHelpers("account");

export default {
  name: "BankAccountTypePix",

  components: {
    Field,
    Form,
  },

  setup() {
    const in_request = ref(false),
      schema = ref(false),
      form_in_request = ref(true),
      form_ref = ref(),
      pix_cpf_cnpj = ref(null);

    const { pix_account, partner } = useGetters({
        pix_account: "getPartnerPixAccount",
        partner: "getPartnerAccount",
      }),
      { updateUserPartnerPix } = useActions({
        updateUserPartnerPix: "account/updateUserPartnerPix",
      });

    const pix_types = getPartnerTypes(partner.value.pf_pj);

    const pix_selected = ref(pix_types[0]),
      fieldsDefinitions = getFieldsDefinitionsPix(),
      structureForm = reactive(getStructure(Object.keys(fieldsDefinitions))),
      buildSchema = (selected) => {
        schema.value = build(getMappedFields([selected.name]));
        nextTick(() => form_ref.value.$forceUpdate());
      };

    let initialValues = {};
    if (pix_account.value && pix_account.value.type)
      pix_types.forEach((type) => {
        if (type.value === pix_account.value.type) {
          pix_selected.value = type;
          initialValues[type.name] = pix_account.value.content;
        }
      });

    buildSchema(pix_selected.value);

    const onSubmit = (values) => {
      const { value, name } = pix_selected.value,
        isPhone = value === "phone",
        isCpfOrCnpj = value === "cpf" || value === "cnpj";

      const content = isPhone
        ? values[name].replace(/[^0-9]/g, "")
        : isCpfOrCnpj
        ? pix_cpf_cnpj.value
        : values[name];

      in_request.value = true;
      updateUserPartnerPix({ type: value, content })
        .then(() => {
          initialValues = { type: value, content };
          notifySuccess("actions.bank_account_changed_success");
        })
        .finally(() => (in_request.value = false));
    };

    const verifyPix = (type) => type.includes("cpf") || type.includes("pj");

    onMounted(() => {
      pix_cpf_cnpj.value = localStorage.getItem("partnerCPFOrCNPJ");
    });

    return {
      partner,
      form_in_request,
      in_request,
      form_ref,
      labels,
      schema,
      initialValues,
      structureForm,
      pix_cpf_cnpj,
      pix_types,
      pix_selected,
      verifyPix,
      onSubmit,
      buildSchema,
    };
  },
};
</script>
