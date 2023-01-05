<template>
  <Form
    ref="form_ref"
    class="q-gutter-md q-mt-lg"
    :initial-values="
      Object.assign(
        {},
        initialValues
      ) /*Assign object to do not reactive dom object*/
    "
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
import { notifyError, notifySuccess } from "@/shared/helpers/notify";
import { ref, reactive, nextTick, onMounted } from "vue";
import { useActions } from "vuex-composition-helpers";
import { Field, Form } from "vee-validate";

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
      pix_cpf_cnpj = ref(null),
      { pix_account, partner } = useGetters({
        pix_account: "getPartnerPixAccount",
        partner: "getPartnerAccount",
      }),
      { updateUserPartnerPix, fetchUserAction } = useActions({
        updateUserPartnerPix: "account/updateUserPartnerPix",
        fetchUserAction: "auth/fetchUserAction",
      });

    const pix_types = [
      {
        label: "E-mail",
        value: "email",
        name: "email_pix",
      },
      {
        label: "CPF",
        value: "cpf",
        name: "document_cpf_pix",
      },
      {
        label: "CNPJ",
        value: "cnpj",
        name: "document_pj_pix",
      },
      {
        label: "Número do Celular",
        value: "phone",
        name: "phone_pix",
      },
      {
        label: "Chave Aleatoria",
        value: "random",
        name: "random_key",
      },
    ].filter((el) => {
      let type = partner.value.pf == "PF" ? "cpf" : "cnpj";
      return el.value !== type;
    });

    const pix_selected = ref(pix_types[0]),
      fieldsDefinitions = {
        email_pix: "email",
        document_cpf_pix: "cpf",
        document_pj_pix: "cnpj",
        phone_pix: "phone",
        random_key: "random",
      },
      structureForm = reactive(getStructure(Object.keys(fieldsDefinitions))),
      buildSchema = (selected) => {
        schema.value = build(getMappedFields([selected.name]));
        nextTick(() => form_ref.value.$forceUpdate());
      };

    let initialValues = {};
    if (pix_account.value && pix_account.value.type) {
      pix_types.forEach((type) => {
        if (type.value === pix_account.value.type) {
          pix_selected.value = type;
          initialValues[type.name] = pix_account.value.content;
        }
      });
    }
    buildSchema(pix_selected.value);
    const onSubmit = (values) => {
      let resource = {
        type: pix_selected.value.value,
        content:
          pix_selected.value.value == "phone"
            ? values[pix_selected.value.name].replace(/[^0-9]/g, "")
            : pix_selected.value.value == "cpf" ||
              pix_selected.value.value == "cnpj"
            ? pix_cpf_cnpj.value
            : values[pix_selected.value.name],
      };
      in_request.value = true;
      updateUserPartnerPix(Object.assign({}, resource))
        .then(() => {
          initialValues = resource;
          notifySuccess("actions.bank_account_changed_success");
        })
        .catch(({ errors }) => {
          notifyError("actions.bank_account_on_changed_error");
          if (errors) {
            Object.values(errors).forEach(notifyError);
          }
        })
        .finally(() => (in_request.value = false));
    };

    const verifyPix = (type) =>
      type.includes("cpf") || type.includes("pj") ? true : false;

    onMounted(() => {
      fetchUserAction();
      pix_cpf_cnpj.value =
        partner.value.pf_pj == "PF"
          ? partner.value.pf_cpf
          : partner.value.pj_cnpj;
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
