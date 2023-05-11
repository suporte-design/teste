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
    <q-item
      @click="redirectToSignUp()"
      clickable
      v-if="hasOtherSignUp != 'not_avaible'"
    >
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
import { showFailMessages } from "@/shared/helpers/notify";
import { rules, labels } from "@/shared/form-presets";
import { useRouter, useRoute } from "vue-router";
import { Field, Form } from "vee-validate";
import { ref, onMounted } from "vue";
import * as yup from "yup";
import { baseURL } from "@/shared/http/api";
import axios from "axios";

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
      hasLoginRoute = ref(""),
      hasOtherSignUp = ref("application");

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

    const onSubmit = ({ email, password }, actions) => {
      in_request.value = true;
      signInAction({
        email,
        senha: password,
        slug: route.params.slug,
      })
        .then(() => {
          deleteUtmParams();
          if (hasLoginRoute.value) {
            router.push({ path: hasLoginRoute.value });
            deleteLoginRoute();
          } else router.push({ name: "dashboard" });
        })
        .catch((error) => {
          showFailMessages(error.errors);
          actions.setFieldValue("password", "");
        })
        .finally(() => (in_request.value = false));
    };

    const redirectToSignUp = () => {
      if (hasOtherSignUp.value !== "application") {
        window.open(hasOtherSignUp.value, "_blank");
        return;
      }

      const utmParams = getUtmParams(),
        routeConf = {
          name: "sign.up",
        };

      if (utmParams) routeConf["query"] = { ...JSON.parse(utmParams) };
      router.push(routeConf);
    };

    const fetchParam = (param) =>
      axios.get(`${baseURL}/api/v1/parameters/p/${route.params.slug}/${param}`);

    onMounted(() => {
      fetchParam("refirect_signup").then(
        (res) => (hasOtherSignUp.value = res.data.value)
      );
    });

    onMounted(() => {
      const loginRoute = getLoginRoute();
      if (loginRoute) hasLoginRoute.value = loginRoute;
      if (!Object.keys(partner.value).length) router.push({ name: "404" });
    });

    return {
      labels,
      schema,
      partner,
      in_request,
      hasOtherSignUp,
      initialValues,
      onSubmit,
      redirectToSignUp,
    };
  },
};
</script>
