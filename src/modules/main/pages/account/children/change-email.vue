<template>
  <page-title class="q-mb-lg" :title="$t('account.change_email')"></page-title>
  <q-intersection
    class="full-height default-shadow default-rounded bg-white full-height-intersection"
    transition="slide-up"
  >
    <!--
    <Form
      class="q-gutter-md"
      :initial-values="
        Object.assign(
          {},
          initialValues
        ) /*Assign object to do not reactive dom object*/
      "
      :validation-schema="schema"
      @submit="onSubmit"
    >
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
            :dense="$q.platform.is.mobile"
            bottom-slots
            clearable
            :stack-label="structure['stack-label']"
            v-bind="field"
            :type="structure.type"
            :debounce="structure.debounce || null"
            :counter="!!structure.maxlength"
            :maxlength="structure.maxlength"
            :model-value="value"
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
    -->
    <div class="q-ma-md q-pa-md">
      <div
        class="bg-grey-4 default-rounded q-pa-md"
        v-html="$t('account.change_email_message')"
      />
      <div class="q-mt-md">
        <q-input
          filled
          disable
          label="E-mail"
          :model-value="initialValues.email"
        >
          <template v-slot:prepend>
            <q-icon name="email" />
          </template>
        </q-input>
      </div>
      <div class="q-mt-md">
        <q-input
          filled
          disable
          label="Celular"
          mask="(XX) XXXXX-XXXXX"
          :model-value="initialValues.celular"
        >
          <template v-slot:prepend>
            <q-icon name="smartphone" />
          </template>
        </q-input>
      </div>
    </div>
    <pre>{{ user }}</pre>
  </q-intersection>
</template>

<script>
import {
  build,
  formChanged,
  getStructure,
  getMappedFields,
} from "@/shared/form-presets";
import { createNamespacedHelpers } from "vuex-composition-helpers";
import { notifySuccess, notifyError } from "@/shared/helpers/notify";
import PageTitle from "@/modules/main/components/page-title";
//import { Field, Form } from "vee-validate";
import { defineComponent, ref } from "vue";

const { useActions, useGetters } = createNamespacedHelpers("account");

export default defineComponent({
  name: "ChangeEmail",

  components: {
    PageTitle,
    // Field,
    // Form,
  },

  setup() {
    const { updateEmailAction } = useActions(["updateEmailAction"]),
      { user } = useGetters({
        user: "getUserAccount",
      });

    const in_request = ref(false),
      fieldsDefinitions = ["passwordValidation", "email"],
      structureForm = getStructure(fieldsDefinitions),
      schema = build(getMappedFields(fieldsDefinitions));

    let initialValues = {
      email: user.value.email,
      celular: user.value.partner.celular, //.celular,
    };

    const onSubmit = (values) => {
      if (formChanged(initialValues, values)) {
        initialValues = values;
        in_request.value = true;

        updateEmailAction({ email: values.email })
          .then(() => notifySuccess("actions.email_changed_success"))
          .catch(() => notifyError("actions.email_on_changed_error"))
          .finally(() => (in_request.value = false));
      } else {
        notifySuccess("actions.email_changed_success");
      }
    };

    return { user, schema, in_request, initialValues, structureForm, onSubmit };
  },
});
</script>
