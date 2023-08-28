<template>
  <page-title
    class="q-mb-lg"
    :title="$t('account.account')"
    video_url="https://www.youtube.com/embed/KiF4pyDHciQ"
  >
  </page-title>

  <q-intersection
    class="full-height default-shadow default-rounded bg-white full-height-intersection"
    transition="slide-up"
  >
    <Form
      class="q-gutter-md q-mt-lg"
      :initial-values="initialValues"
      :validation-schema="schema"
      @submit="onSubmit"
    >
      <q-card-section class="row form-inputs-content justify-between">
        <Field
          v-for="(structure, key) in structureForm"
          :key="key"
          :name="structure.name"
          v-slot="{ errorMessage, value, field }"
        >
          <q-select
            v-if="structure.type === 'select'"
            style="width: 100%"
            outlined
            :dense="$q.platform.is.mobile"
            filled
            clearable
            bottom-slots
            v-bind="field"
            :type="structure.type"
            :mask="structure.mask"
            :counter="!!structure.maxlength"
            :maxlength="structure.maxlength"
            :model-value="value"
            :label="structure.label"
            :error-message="errorMessage"
            :error="!!errorMessage"
            :options="structure.options"
          >
            <template v-slot:before>
              <q-icon :name="structure.icon" />
            </template>
          </q-select>
          <q-input
            v-else
            :disable="
              structure.label == 'CNPJ' || structure.label == 'CPF'
                ? true
                : false
            "
            style="width: 100%"
            class="q-mb-sm"
            filled
            bottom-slots
            :dense="$q.platform.is.mobile"
            clearable
            :stack-label="structure['stack-label']"
            v-bind="field"
            :type="structure.type"
            :mask="
              structure.label == 'Telefone'
                ? getPhoneMask(value)
                : structure.mask
            "
            :counter="!!structure.maxlength"
            :maxlength="structure.maxlength"
            :model-value="value"
            :label="structure.label"
            :error-message="errorMessage"
            :error="!!errorMessage"
          >
            <template v-slot:before>
              <q-icon :name="structure.icon" />
            </template>
          </q-input>
        </Field>
      </q-card-section>
      <q-card-section class="row q-mt-none q-pt-none">
        <q-btn
          color="grey"
          outline
          class="full-width bg-grey-10 q-mt-sm q-pa-sm q-pr-lg q-pl-lg"
          type="submit"
          :label="$t('global.save')"
          :loading="in_request"
          :disable="in_request"
        />
      </q-card-section>
    </Form>
  </q-intersection>
</template>

<script>
import {
  labels,
  getStructure,
  build,
  getMappedFields,
  buildInitialValues,
  getFormValuesChanged,
} from "@/shared/form-presets";
import { notifyError, notifySuccess } from "@/shared/helpers/notify";
import { useGetters, useActions } from "vuex-composition-helpers";
import PageTitle from "@/modules/main/components/page-title";
import { Field, Form } from "vee-validate";
import { ref } from "vue";

export default {
  name: "PersonalInfo",

  components: {
    PageTitle,
    Field,
    Form,
  },

  setup() {
    const in_request = ref(false),
      { partner } = useGetters({
        partner: "account/getPartnerAccount",
      });

    let physic_type = {
        complete_name: "nome",
        birthdate: "pf_nascimento",
        document_cpf_no_required: "pf_cpf",
        document_rg: "pf_rg",
        pf_pis_pasep: "pf_pis_pasep",
        phone: "fone",
        celular: "celular",
        parent_name: "pf_nome_pai",
        mother_name: "pf_nome_mae",
        uf_birth: "pf_nasc_uf",
        city_birth: "pf_cidade_nascimento",
        education: "pf_nasc_escolaridade",
        sex: "sexo",
      },
      juridic_type = {
        fantasy_name: "pj_fantasia",
        social_name: "pj_razaosocial",
        document_pj_no_required: "pj_cnpj",
        document_ie: "pj_ie",
        phone: "fone",
        celular: "celular",
        sex: "sexo",
        nome: "pj_nome_contato",
        email_contact: "pj_email_contato",
        document_cpf_contact: "pf_cpf", // "pj_cpf_contato",
      };

    let isJuridic =
      partner.value.pf_pj &&
      partner.value.pf_pj.toString().toUpperCase() === "PJ";

    const fieldsDefinitions = {
      ...(isJuridic ? juridic_type : physic_type),
    };

    const structureForm = getStructure(Object.keys(fieldsDefinitions)),
      schema = build(getMappedFields(Object.keys(fieldsDefinitions)));

    let initialValues = buildInitialValues(
      fieldsDefinitions,
      structureForm,
      partner.value
    );

    const { updateUserPartnerAction } = useActions({
        updateUserPartnerAction: "account/updateUserPartnerAction",
      }),
      { fetchUserAction } = useActions({
        fetchUserAction: "auth/fetchUserAction",
      });

    const onSubmit = (values) => {
      let payload = getFormValuesChanged(
        fieldsDefinitions,
        initialValues,
        values
      );

      if (Object.keys(payload).length > 0) {
        in_request.value = true;

        if ("pf_cpf" in payload)
          payload.pf_cpf = payload.pf_cpf.replace(/\D/g, "");

        updateUserPartnerAction(payload)
          .then(() => {
            initialValues = values;
            notifySuccess("actions.data_changed_success");
          })
          .catch(({ errors, message }) => {
            const notify = (error) => notifyError(error, false);

            if (errors) Object.values(errors).forEach(notify);

            if (message) notify(message);
          })
          .finally(() => {
            in_request.value = false;
            fetchUserAction();
          });
      } else {
        notifySuccess("actions.data_changed_success");
      }
    };

    const getPhoneMask = (value) => {
      if (value) {
        return value.length == 14 ? "(##) ####-#####" : "(##) #####-####";
      } else return "(##) #####-####";
    };

    return {
      labels,
      schema,
      in_request,
      initialValues,
      structureForm,
      onSubmit,
      getPhoneMask,
    };
  },
};
</script>
