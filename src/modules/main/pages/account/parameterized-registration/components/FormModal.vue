<template>
  <q-dialog
    persistent
    v-model="persistent"
    transition-show="scale"
    transition-hide="scale"
  >
    <q-card style="width: 460px">
      <q-card-section>
        <q-form @submit="onSubmit" greedy>
          <div class="q-pa-md">
            <AddressStep
              v-if="step === 'address_step'"
              :partner="partner"
              :step="step"
            />
            <PFOrPJStep
              v-if="step === 'pf_or_pj_step'"
              :partner="partner"
              :step="step"
            />
            <PaymentType
              v-if="step === 'payment_type_step'"
              :partner="partner"
              :step="step"
            />
          </div>
          <hr class="q-mr-md q-ml-md q-mt-md" />
          <q-card-actions align="right">
            <q-btn flat icon="logout" label="Sair" v-close-popup />
            <q-btn type="submit" color="black" label="Próximo" />
          </q-card-actions>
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
const step = ref("payment_type_step");

const { partner } = useGetters({
    partner: "account/getPartnerAccount",
  }),
  { fetchBanksListAction } = useActions({
    fetchBanksListAction: "account/fetchBanksListAction",
  });

const onSubmit = (e) => {
  alert("submit");
  console.log(e);
};

onMounted(() => fetchBanksListAction());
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
