<template>
  <q-dialog
    persistent
    v-model="persistent"
    transition-show="scale"
    transition-hide="scale"
  >
    <q-card style="width: 460px">
      <q-linear-progress
        indeterminate
        color="grey-8"
        class="q-pa-sm"
        v-show="in_request"
      />

      <q-card-section>
        <q-form @submit="onSubmit()" greedy>
          <div class="q-pa-md">
            <AddressStep
              :step="step"
              :partner="partner"
              @getPayload="getPayload"
              v-if="step === 'address_step'"
            />
            <PFOrPJStep
              :step="step"
              :partner="partner"
              @getPayload="getPayload"
              v-if="step === 'pf_or_pj_step'"
            />
            <PaymentType
              :step="step"
              :partner="partner"
              @getPayload="getPayload"
              v-if="step === 'payment_type_step'"
            />

            <!-- Customizable Steps -->
            <template
              v-for="(stepData, stepKey) in customizableSteps"
              :key="stepKey"
            >
              <CustomizableStep
                v-if="step === stepKey"
                :headContent="stepData.head_content"
                :fields="stepData.fields"
                @getPayload="getPayload"
              />
            </template>
          </div>
        </q-form>
      </q-card-section>
    </q-card>
  </q-dialog>
</template>

<script setup>
import { useGetters, useActions } from "vuex-composition-helpers";
import { onMounted, ref } from "vue";

import AddressStep from "./steps/AddressStep.vue";
import PaymentType from "./steps/PaymentType.vue";
import PFOrPJStep from "./steps/PFOrPJStep.vue";
import CustomizableStep from "./steps/CustomizableStep.vue";

const in_request = ref(false);
const persistent = ref(true);
const payload = ref({});
const step = ref("");

const { partner, parent, formSteps, customizableSteps } = useGetters({
    partner: "account/getPartnerAccount",
    parent: "partner/getPartner",
    formSteps: "account/getParameterizedRegistrationSteps",
    customizableSteps: "account/getCustomizableSteps",
  }),
  {
    fetchBanksListAction,
    updateUserPartnerAction,
    fetchSignUpSkeletonAction,
    fetchParameterizedRegistrationParam,
  } = useActions({
    fetchBanksListAction: "account/fetchBanksListAction",
    updateUserPartnerAction: "account/updateUserPartnerAction",
    fetchSignUpSkeletonAction: "auth/fetchSignUpSkeletonAction",
    fetchParameterizedRegistrationParam:
      "account/fetchParameterizedRegistrationParam",
  });

const getPayload = (data) => (payload.value = data);

const goToNextStep = () =>
  (step.value = formSteps.value[formSteps.value.indexOf(step.value) + 1]);

const onSubmit = () => {
  in_request.value = true;
  updateUserPartnerAction(payload.value).finally(() => {
    in_request.value = false;
    // verificar se o step atual não é o ultimo, caso não, ir para o proximo
    if (formSteps.value.indexOf(step.value) < formSteps.value.length - 1) {
      goToNextStep();
    } else {
      alert("Parabéns, sua conta foi criada com sucesso!");
    }
  });
};

onMounted(() => {
  fetchParameterizedRegistrationParam({
    slug: parent.value.slug,
    param: "product_help",
  }).then(() => (step.value = formSteps.value[0]));
  fetchSignUpSkeletonAction({ slug: parent.value.slug });
  fetchBanksListAction();
  // define o primeiro step do form
});
</script>

<style lang="scss">
.input-label {
  font-size: 13px;
  font-weight: 600;
  margin-top: 20px;
  margin-bottom: 2px;
  color: #111928;
  text-transform: uppercase;
}
</style>
