<template>
  <q-dialog
    persistent
    v-model="persistent"
    transition-show="scale"
    transition-hide="scale"
  >
    <q-card style="width: 460px">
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

const persistent = ref(true);
const payload = ref({});
const step = ref("");

const { partner, formSteps } = useGetters({
    partner: "account/getPartnerAccount",
    formSteps: "account/getParameterizedRegistrationSteps",
  }),
  { fetchBanksListAction, updateUserPartnerAction } = useActions({
    fetchBanksListAction: "account/fetchBanksListAction",
    updateUserPartnerAction: "account/updateUserPartnerAction",
  });

const getPayload = (data) => (payload.value = data);

const goToNextStep = () =>
  (step.value = formSteps.value[formSteps.value.indexOf(step.value) + 1]);

const onSubmit = () => {
  updateUserPartnerAction(payload.value).finally(() => {
    // verificar se o step atual não é o ultimo, caso não, ir para o proximo
    if (formSteps.value.indexOf(step.value) < formSteps.value.length - 1) {
      goToNextStep();
    }
  });
};

onMounted(() => {
  fetchBanksListAction();

  // define o primeiro step do form
  step.value = formSteps.value[0];
});
</script>

<style lang="scss">
.input-label {
  font-size: 13px;
  font-weight: 600;
  margin-bottom: 2px;
  color: #111928;
  text-transform: uppercase;
}
</style>
