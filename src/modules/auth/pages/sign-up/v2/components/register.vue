<template>
  <q-intersection transition="slide-left">
    <confirm-dialog :content="layout.warning_message" />
    <div class="text-center">
      <q-item-label class="title text-grey-9">{{ layout.title }}</q-item-label>
      <q-item-label class="q-mb-md subtitle text-grey-9">{{
        layout.subtitle
      }}</q-item-label>
    </div>
    <!--
    <social-sign-up />
    -->
    <form-step-one
      v-if="stepper === 1"
      :type-person="person_types"
      :signup-cnaes="signup_cnaes"
      @changedPersonType="changedPersonType"
      @finished="onStepChange"
    />
    <form-step-two
      v-if="stepper === 2"
      :type-person="person_types"
      :slug-ready-only="slug_readonly"
      @finished="onStepChange"
    />
    <form-step-three
      v-if="stepper === 3"
      :type-person="person_types"
      :slug-ready-only="slug_readonly"
      @finished="onStepChange"
    />
    <form-step-four
      v-if="stepper === 4"
      :type-person="person_types"
      :slug-ready-only="slug_readonly"
      @finished="onStepChange"
    />
    <footer-content v-if="docContent" :doc-content="docContent" />
  </q-intersection>
</template>

<script>
import ConfirmDialog from "@/modules/auth/pages/sign-up/v2/components/confirmDialog";
import FooterContent from "@/modules/auth/pages/sign-up/v2/components/footerContent";
// import SocialSignUp from "@/modules/auth/pages/sign-up/v2/components/socialSignUp";
import FormStepOne from "@/modules/auth/pages/sign-up/v2/components/formStepOne";
import FormStepTwo from "@/modules/auth/pages/sign-up/v2/components/formStepTwo";
import FormStepThree from "@/modules/auth/pages/sign-up/v2/components/formStepThree";
import FormStepFour from "@/modules/auth/pages/sign-up/v2/components/formStepFour";

import { createNamespacedHelpers } from "vuex-composition-helpers";
import { generateSignUpPayload } from "./setup";
import { useReCaptcha } from "vue-recaptcha-v3";
import { useRoute } from "vue-router";
import { ref, nextTick } from "vue";

const partnerNamespace = createNamespacedHelpers("partner"),
  { useActions, useGetters } = createNamespacedHelpers("auth");

export default {
  name: "Register",

  components: {
    FormStepOne,
    FormStepTwo,
    FormStepThree,
    FormStepFour,
    FooterContent,
    ConfirmDialog,
    // SocialSignUp,
  },

  emits: ["submitted"],

  props: {
    layout: {
      require: true,
      type: Object,
    },
    typePerson: {
      require: true,
      type: Array,
    },
  },

  setup(props, root) {
    const stepper = ref(3),
      docContent = ref(null),
      route = useRoute();

    let formData = {};

    const { slugPartner } = partnerNamespace.useGetters({
        slugPartner: "getPartnerSlug",
      }),
      { slug_readonly, person_types, signup_cnaes } = useGetters({
        slug_readonly: "getSlugIsReadyOnly",
        person_types: "getRegisterPersonType",
        signup_cnaes: "getSignUpCnaes",
      }),
      { fetchTerms } = useActions(["fetchTerms"]);

    const { executeRecaptcha, recaptchaLoaded } = useReCaptcha();

    const submit = async () => {
      // reCAPTCHA
      await recaptchaLoaded();
      let token = await executeRecaptcha("login"),
        socialNetworks =
          formData.instagram && formData.instagram.length > 0
            ? {
                social_networks: [
                  {
                    network: "instagram",
                    content: formData.instagram.replace("@", ""),
                  },
                ],
              }
            : {};

      let data = generateSignUpPayload(
        { token },
        formData,
        socialNetworks,
        slugPartner.value,
        route.query.indicated_by
      );

      root.emit("submitted", Object.assign(route.query, data));
    };

    const onStepChange = (values) => {
      formData = Object.assign(formData, values.data);

      if (values.goTo == 10) submit();
      stepper.value = values.goTo;
    };

    const changedPersonType = (type) => {
      docContent.value = null;
      nextTick(() => {
        fetchTerms({ type }).then(({ data }) => {
          let mergedDocs = { ops: [] };

          mergedDocs.ops = data.reduce((acc, e) => {
            return acc.concat(e.doc.ops);
          }, []);

          docContent.value = {
            content: data.length ? mergedDocs : [],
            type: type,
          };
        });
      });
    };

    changedPersonType("pf");

    return {
      stepper,
      docContent,
      person_types,
      slug_readonly,
      signup_cnaes,
      changedPersonType,
      onStepChange,
    };
  },
};
</script>

<style lang="scss">
.title {
  font-size: 25px;
  font-weight: 500;
}

.subtitle {
  font-size: 1em;
  font-weight: 400;
}

.mobile {
  .title {
    font-size: 1.2em;
  }
  .subtitle {
    font-size: 1em;
  }
}
</style>
