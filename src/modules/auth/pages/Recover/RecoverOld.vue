<template>
  <h6 class="text-subtitle2 q-ml-lg">
    {{ $t("login.recover.title") }}
  </h6>
  <p class="text-subtitle3 text-left q-ml-lg q-mb-lg">
    {{ $t("login.recover.orientation") }}
  </p>
  <Form
    class="q-gutter-md"
    :initial-values="initialValues"
    :validation-schema="schema"
    @submit="onSubmit"
  >
    <q-card-section>
      <Field name="email" v-slot="{ errorMessage, value, field }">
        <q-input
          autocomplete="on"
          filled
          :label="labels.email"
          :placeholder="$t('forms.placeholders.email')"
          :model-value="value"
          v-bind="field"
          :error-message="errorMessage"
          :error="!!errorMessage"
        />
      </Field>
      <q-btn
        class="q-mt-md q-mb-lg bg-custom-color"
        type="submit"
        :label="$t('login.recover.submit')"
        :loading="in_request"
        :disable="in_request"
      />
    </q-card-section>
  </Form>
</template>

<script>
import { useActions, useGetters } from "vuex-composition-helpers";
import { rules, labels } from "@/shared/form-presets";
import { useRouter, useRoute } from "vue-router";
import { Field, Form } from "vee-validate";
import { Notify } from "quasar";
import * as yup from "yup";
import { ref } from "vue";

export default {
  name: "Recover",

  components: {
    Field,
    Form,
  },

  setup() {
    const in_request = ref(false),
      router = useRouter(),
      route = useRoute();

    /**
     * definitions for form schema
     * @returns {*}
     */
    const schema = (() => {
      const { emailLogin } = rules;
      return yup.object({ email: emailLogin });
    })();

    const initialValues = {};

    const { sendEmailAction } = useActions({
        sendEmailAction: "auth/sendEmailAction",
      }),
      { partner } = useGetters({
        partner: "partner/getPartner",
      });

    const onSubmit = (values, actions) => {
      in_request.value = true;
      sendEmailAction({
        email: values.email,
        slug: route.params.slug,
      })
        .then(() => {
          router.push({
            name: "recover.confirm.code",
            params: {
              email: values.email,
            },
          });
        })
        .catch(({ errors, message }) => {
          actions.setFieldValue("password", "");

          const notify = (error) => {
            Notify.create({
              message: error,
              position: "top-right",
              color: "red",
              icon: "fas fa-exclamation",
            });
          };

          if (errors) Object.values(errors).forEach(notify);
          if (message) notify(message);
        })
        .finally(() => {
          in_request.value = false;
        });
    };

    return {
      partner,
      in_request,
      labels,
      schema,
      initialValues,
      onSubmit,
    };
  },
};
</script>
