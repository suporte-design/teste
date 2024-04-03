<template>
  <DashAreaComponent title="Total em cŕeditos" :titleBorder="false">
    <div style="margin-top: -15px;">
      <vue3-autocounter
        :duration="1"
        separator="."
        :decimals="2"
        ref="counter"
        :autoinit="true"
        :startAmount="0"
        :endAmount="creditData.points_received"
        decimalSeparator=","
        class="text-counter-size"
      />
    </div>
    <div class="row q-mt-sm">
      <div class="col-12 col-md-6 text-uppercase text-grey-9 q-pr-sm">
        Resgatados:
        <vue3-autocounter
          :duration="1"
          separator="."
          :decimals="2"
          ref="counter"
          :autoinit="true"
          :startAmount="0"
          :endAmount="creditData.points_rescued"
          decimalSeparator=","
          class="text-counter-size2"
        />
        <q-btn
          dense
          outline
          color="black"
          icon="receipt_long"
          label="Extrato"
          class="full-width q-mt-md"
          @click="redirect('/my-points/extracts')"
        />
      </div>

      <div
        class="col-12 col-md-6 text-uppercase text-grey-9 q-pl-sm"
        :class="{
          'border-left': !isMobile,
        }"
      >
        <div
          class="text-subtitle2 text-red"
          :class="{
            'expire-value-position-desktop': !isMobile,
            'expire-value-position-mobile': isMobile,
          }"
        >
          A expirar:
          {{
            creditData.points_expire_soon > 0
              ? creditData.points_expire_soon
              : "0,00"
          }}
        </div>
        Resgatar:
        <vue3-autocounter
          :duration="1"
          separator="."
          :decimals="2"
          ref="counter"
          :autoinit="true"
          :startAmount="0"
          :endAmount="creditData.balance"
          decimalSeparator=","
          class="text-counter-size2"
        />
        <q-btn
          dense
          outline
          color="black"
          icon="payments"
          label="Resgatar"
          class="full-width q-mt-md"
          @click="redirect('/my-points/award')"
        />
      </div>
    </div>
  </DashAreaComponent>
</template>

<script>
import Vue3autocounter from "vue3-autocounter";
import DashAreaComponent from "./DashAreaComponent.vue";
import { useRouter } from "vue-router";
import { useQuasar } from "quasar";

export default {
  name: "CreditDataComponent",

  props: {
    creditData: {
      type: Object,
      required: true,
    },
  },

  components: { DashAreaComponent, "vue3-autocounter": Vue3autocounter },

  setup() {
    const $q = useQuasar();
    const router = useRouter();

    const isMobile = $q.screen.width < 700;

    return {
      isMobile,
      redirect: (endpoint) => {
        router.push(endpoint);
      },
    };
  },
};
</script>

<style scoped>
.text-counter-size {
  font-size: 20px;
  font-weight: 300;
  color: #000000;
}

.text-counter-size2 {
  font-size: 11.5pt;
  color: #454545;
}

.border-left {
  border-left: 1px solid grey;
}

.expire-value-position-desktop {
  margin-top: -22.5px;
  font-size: 8pt;
}

.expire-value-position-mobile {
  margin-top: 15px;
  font-size: 8pt;
}
</style>
