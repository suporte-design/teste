<template>
  <div class="q-mr-lg q-ml-lg text-justify">
    <h6 class="text-subtitle2">
      {{ $t("login.recover.titleConfirm") }}
    </h6>
    <p class="text-subtitle3">
      {{ $t(text_orientation) }}
    </p>
    <p class="text-subtitle3 q-mb-lg">
      {{ $t("login.recover.orientation_text") }}
    </p>
  </div>
  <Form
    class="q-gutter-md"
    :initial-values="initialValues"
    :validation-schema="schema"
    @submit="onSubmit"
  >
    <q-card-section>
      <Field name="code" v-slot="{ errorMessage, value, field }">
        <q-input
          autocomplete="on"
          filled
          :label="labels.code"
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
import { ref } from "vue";
import { useActions, useGetters } from "vuex-composition-helpers";
import { Notify } from "quasar";
import { Field, Form } from "vee-validate";
import { useRouter, useRoute } from "vue-router";
import { rules, labels } from "@/shared/form-presets";
import * as yup from "yup";

export default {
  components: {
    Field,
    Form,
  },
  setup() {
    const in_request = ref(false);

    /**
     * definitions for form schema
     * @returns {*}
     */
    const schema = (() => {
      const { code } = rules;

      return yup.object({ code });
    })();

    const initialValues = {};

    const { sendCodeAction } = useActions({
      sendCodeAction: "auth/sendCodeAction",
    });

    const router = useRouter();
    const route = useRoute();

    const df_text = "login.recover.orientation";
    const text_orientation = ref(df_text);

    if (route.query.channel && route.query.channel) {
      text_orientation.value =
        {
          sms: "login.recover.orientation_wpp",
          whatsapp: "login.recover.orientation_sms",
        }[route.query.channel] || df_text;
    }

    function onSubmit(values, actions) {
      in_request.value = true;

      sendCodeAction({
        code: values.code,
        email: route.params.email,
        slug: route.params.slug,
      })
        .then(() => {
          router.push({
            name: "recover.password.change",
            params: {
              code: values.code,
              email: route.params.email,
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

          if (errors) {
            Object.values(errors).forEach(notify);
          }

          if (message) {
            notify(message);
          }
        })
        .finally(() => {
          in_request.value = false;
        });
    }

    const { partner } = useGetters({
      partner: "partner/getPartner",
    });

    return {
      partner,
      text_orientation,
      in_request,
      labels,
      schema,
      initialValues,
      onSubmit,
    };
  },
};
</script>
