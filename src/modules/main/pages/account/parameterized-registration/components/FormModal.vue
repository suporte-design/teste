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
        <div class="q-pr-md q-pl-md" v-if="formSteps.length">
          <div class="text-right">
            <q-badge
              color="grey"
              transparent
              class="q-pa-sm"
              style="font-size: 12pt"
            >
              {{ formSteps.indexOf(step) + 1 }}/{{ formSteps.length }}
            </q-badge>
          </div>
        </div>
      </q-card-section>

      <q-card-section>
        <div
          style="margin-top: -20px"
          class="text-h5 text-weight-bold text-center"
          v-html="'Falta pouco'"
        />
        <q-form @submit="onSubmit()" greedy>
          <div class="q-pa-md">
            <AddressStep
              :step="step"
              :partner="partner"
              :stepIndex="formSteps.indexOf(step)"
              @getPayload="getPayload"
              @goToPreviousStep="goToPreviousStep"
              v-if="step === 'address_step'"
            />
            <PFOrPJStep
              :step="step"
              :partner="partner"
              :stepIndex="formSteps.indexOf(step)"
              @getPayload="getPayload"
              @goToPreviousStep="goToPreviousStep"
              v-if="step === 'pf_or_pj_step'"
            />
            <PaymentType
              :step="step"
              :partner="partner"
              :stepIndex="formSteps.indexOf(step)"
              @getPayload="getPayload"
              @goToPreviousStep="goToPreviousStep"
              v-if="step === 'payment_type_step'"
            />
            <DocumentStep
              :step="step"
              :partner="partner"
              :stepIndex="formSteps.indexOf(step)"
              @getPayload="getPayload"
              @goToPreviousStep="goToPreviousStep"
              v-if="step === 'document_step'"
            />

            <!-- Customizable Steps -->
            <template
              v-for="(stepData, stepKey) in customizableSteps"
              :key="stepKey"
            >
              <CustomizableStep
                v-if="step === stepKey"
                :step="step"
                :partner="partner"
                :headContent="stepData.headContent"
                :fields="stepData.fields"
                :stepIndex="formSteps.indexOf(step)"
                @getPayload="getPayload"
                @goToPreviousStep="goToPreviousStep"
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

import PFOrPJStep from "./steps/PFOrPJStep.vue";
import AddressStep from "./steps/AddressStep.vue";
import PaymentType from "./steps/PaymentType.vue";
import DocumentStep from "./steps/DocumentStep.vue";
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

const goToPreviousStep = () =>
  (step.value = formSteps.value[formSteps.value.indexOf(step.value) - 1]);

const onSubmit = () => {
  in_request.value = true;
  updateUserPartnerAction(payload.value).finally(() => {
    in_request.value = false;
    // verificar se o step atual não é o ultimo, caso não, ir para o proximo
    if (formSteps.value.indexOf(step.value) < formSteps.value.length - 1)
      goToNextStep();
    else {
      alert("Parabéns, sua conta foi criada com sucesso!");
    }
  });
};

onMounted(() => {
  fetchParameterizedRegistrationParam({
    slug: parent.value.slug,
    param: "parameterized_registration",
    // define o primeiro step do form
  }).then(() => (step.value = formSteps.value[0]));
  fetchSignUpSkeletonAction({ slug: parent.value.slug });
  fetchBanksListAction();
});
</script>

<style lang="scss">
.input-label {
  font-size: 13px;
  font-weight: 600;
  margin-top: 12px;
  margin-bottom: 2px;
  color: #111928;
  text-transform: uppercase;
}
</style>
