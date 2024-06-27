<template>
  <q-card class="form">
    <FormTopComponent :step="step" />
    <q-form @submit="onSubmit" greedy>
      <q-card-section>
        <component
          @returnForm="step--"
          @saveForm="handlePayload"
          :userEmail="payload.email"
          :is="getFormStepComponent(step)"
          :selectedPartnerType="selectedPartnerType"
          @setSelectedPartnerType="selectedPartnerType = $event"
        />
        <hr class="q-mt-md" />
        <p class="flex justify-start items-center">
          <span>
            Você já possui uma conta?
          </span>
          <a style="color: #000" class="anchor-link-external" target="_blank" 
          :href="baseFrontUrl + '/flipnet/login'"
          rel="noopener noreferrer"
          >Entrar</a>
        </p>
      </q-card-section>
    </q-form>
  </q-card>
</template>

<script setup>
import FormStepThreeComponent from "./steps/FormStepThreeComponent.vue";
import FormStepTwoComponent from "./steps/FormStepTwoComponent.vue";
import FormStepOneComponent from "./steps/FormStepOneComponent.vue";
import FormSuccessComponent from "./steps/FormSuccessComponent.vue";
import { createNamespacedHelpers } from "vuex-composition-helpers";
import { notifyError } from "@/shared/helpers/notify";
import FormTopComponent from "./FormTopComponent.vue";
import { useReCaptcha } from "vue-recaptcha-v3";
import { baseFrontUrl } from "@/shared/http/api";
import { onMounted, ref, defineProps } from "vue";
import { getParams } from "../../../../../shared/helpers/getParams";

const { useActions } = createNamespacedHelpers("auth");
const { fetchBlogSignUpSkeleton, storeSignUp } = useActions([
  "fetchBlogSignUpSkeleton",
  "storeSignUp",
]);
const { executeRecaptcha, recaptchaLoaded } = useReCaptcha();

const step = ref(1);
const selectedPartnerType = ref("pf");
const payload = ref({});

const props = defineProps({
  utmParams: {
    type: Object,
    required: true
  }
})

function handlePayload(stepData) {
  payload.value = { ...payload.value, ...stepData };
}

function filterByType(obj, type) {
  const pfFields = ["pf_cpf", "pf_nascimento"];
  const pjFields = ["pj_cnpj", "pj_fantasia", "pj_cnaes"];

  let allowedFields;

  if (type === "pf") {
    allowedFields = pfFields;
  } else if (type === "pj") {
    allowedFields = pjFields;
  } else {
    throw new Error("Invalid type. Must be 'pf' or 'pj'.");
  }

  // Keep all non-specific fields and filter out the unwanted specific fields
  return Object.fromEntries(
    Object.entries(obj).filter(([key, value]) => {
      console.log(value);
      return (
        (!key.startsWith("pf_") && !key.startsWith("pj_")) ||
        allowedFields.includes(key)
      );
    })
  );
}

async function onSubmit() {
  if (step.value < 3) step.value++;
  else {
    await recaptchaLoaded();
    let recaptchaToken = await executeRecaptcha("login");
    let filteredData = filterByType(payload.value, selectedPartnerType.value);

    console.log('SIGNUP: save utms', props.utmParams);

    storeSignUp({
      ...filteredData,
      pf_pj: selectedPartnerType.value,
      recaptcha_response: recaptchaToken,
      utm_source: props.utmParams.utm_source,
      utm_medium: props.utmParams.utm_medium,
      utm_campaign: props.utmParams.utm_campaign
    })
      .then(() => step.value++)
      .catch(() => notifyError("Erro ao cadastrar usuário."));
  }
}

const getFormStepComponent = (stepId) => {
  const stepComponents = {
    1: FormStepOneComponent,
    2: FormStepTwoComponent,
    3: FormStepThreeComponent,
    4: FormSuccessComponent,
  };

  return stepComponents[stepId] || null;
};

onMounted(() => fetchBlogSignUpSkeleton("flipnet"));
</script>

<style lang="scss" scoped>
.form {
  border-radius: 20px;
  height: 850px;
}
</style>
