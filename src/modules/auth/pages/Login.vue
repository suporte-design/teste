<template>
  <h6 class="text-subtitle2 q-ml-lg text-uppercase text-grey-8">
    {{ $t("login.welcome", { name: partner.name }) }}
  </h6>
  <Form
    class="q-gutter-md"
    :initial-values="initialValues"
    :validation-schema="schema"
    @submit="onSubmit"
  >
    <q-card-section>
      <div>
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
      </div>
      <div class="q-mt-sm">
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
      </div>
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
    <q-item @click="redirectToSignUp()" clickable>
      <q-item-label>
        {{ $t("login.createAccount") }}
      </q-item-label>
    </q-item>
  </q-card-section>
</template>

<script>
import { getLoginRoute, deleteLoginRoute } from "../../partner/storage";
import SocialLogin from "@/modules/auth/pages/components/social-login";
import { useActions, useGetters } from "vuex-composition-helpers";
import { getUtmParams, deleteUtmParams } from "@/shared/helpers/utmHelper";
import { rules, labels } from "@/shared/form-presets";
import { notifyError } from "@/shared/helpers/notify";
import { useRouter, useRoute } from "vue-router";
import { Field, Form } from "vee-validate";
import { ref, onMounted } from "vue";
import * as yup from "yup";

export default {
  name: "Login",

  components: {
    SocialLogin,
    Field,
    Form,
  },

  setup() {
    const router = useRouter(),
      route = useRoute(),
      in_request = ref(false),
      hasLoginRoute = ref("");

    const schema = (() => {
      const { emailLogin, password } = rules;
      return yup.object({ email: emailLogin, password });
    })();

    const urlParams = new URLSearchParams(window.location.search),
      initialValues = { email: urlParams.get("email") };

    const { signInAction } = useActions({
        signInAction: "auth/signInAction",
      }),
      { partner } = useGetters({
        partner: "partner/getPartner",
      });

    const onSubmit = (values, actions) => {
      in_request.value = true;
      signInAction({
        email: values.email,
        senha: values.password,
        slug: route.params.slug,
      })
        .then(() => {
          deleteUtmParams();
          if (hasLoginRoute.value) {
            router.push({ path: hasLoginRoute.value });
            deleteLoginRoute();
          } else router.push({ name: "dashboard" });
        })
        .catch(({ errors, message }) => {
          actions.setFieldValue("password", "");
          const notify = (error) => notifyError(error, false);

          if (errors) Object.values(errors).forEach(notify);
          if (message) notify(message);
        })
        .finally(() => (in_request.value = false));
    };

    const redirectToSignUp = () => {
      const utmParams = getUtmParams();

      if (utmParams) {
        router.push({
          name: "sign.up",
          query: { ...JSON.parse(utmParams) },
        });
      } else router.push({ name: "sign.up" });
    };

    onMounted(() => {
      const loginRoute = getLoginRoute();
      if (loginRoute) hasLoginRoute.value = loginRoute;
    });

    return {
      labels,
      schema,
      partner,
      in_request,
      initialValues,
      onSubmit,
      redirectToSignUp,
    };
  },
};
</script>
