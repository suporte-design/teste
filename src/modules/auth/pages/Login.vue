<template>
  <h6 class="text-subtitle2 q-ml-lg">
    {{ $t("login.welcome", { name: partner.name }) }}
  </h6>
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
      <Field name="password" v-slot="{ errorMessage, value, field }">
        <q-input
          type="password"
          filled
          autocomplete="on"
          :label="labels.password"
          :model-value="value"
          v-bind="field"
          :error-message="errorMessage"
          :error="!!errorMessage"
        />
      </Field>
      <q-btn
        class="q-mt-md full-width no-shadow"
        color="dark"
        unelevated
        type="submit"
        :label="$t('login.submit')"
        :loading="in_request"
        :disable="in_request"
      />
    </q-card-section>
  </Form>
  <social-login />
  <q-card-section class="text-center q-pa-lg">
    <q-item :to="{ name: 'recover' }">
      <q-item-label>
        {{ $t("login.forgetPassword") }}
      </q-item-label>
    </q-item>
    <q-item :to="{ name: 'sign.up' }">
      <q-item-label>
        {{ $t("login.createAccount") }}
      </q-item-label>
    </q-item>
  </q-card-section>
</template>
<script>
import { ref } from "vue";
import { useActions, useGetters } from "vuex-composition-helpers";
import { Field, Form } from "vee-validate";
import { useRouter, useRoute } from "vue-router";
import { rules, labels } from "@/shared/form-presets";
import * as yup from "yup";
import { notifyError } from "@/shared/helpers/notify";
import SocialLogin from "@/modules/auth/pages/components/social-login";

export default {
  components: {
    SocialLogin,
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
      const { emailLogin, password } = rules;
      return yup.object({ email: emailLogin, password });
    })();

    const urlParams = new URLSearchParams(window.location.search);

    const initialValues = { email: urlParams.get("email") };

    const { signInAction } = useActions({
      signInAction: "auth/signInAction",
    });

    const router = useRouter();
    const route = useRoute();

    function onSubmit(values, actions) {
      in_request.value = true;

      signInAction({
        email: values.email,
        senha: values.password,
        slug: route.params.slug,
      })
        .then(() => {
          router.push({ name: "dashboard" });
        })
        .catch(({ errors, message }) => {
          actions.setFieldValue("password", "");

          const notify = (error) => {
            notifyError(error, false);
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
      in_request,
      labels,
      schema,
      initialValues,
      onSubmit,
    };
  },
};
</script>
