<template>
  <q-page-sticky
    position="top-right"
    :offset="[18, 18]"
    style="z-index: 99999; margin-top: 0; margin-right: 0;"
  >
    <q-card class="bg-white q-pa-sm" style="width: 210px; height: 100vh;">
      <div class="row">
        <div style="font-size: 10pt" class="text-uppercase text-grey-8">
          carrinho<br /><span style="font-size: 6pt"
            >itens: {{ getCheckoutData.length }}</span
          >
        </div>
        <q-space />
        <q-btn
          flat
          round
          dense
          icon="close"
          color="red"
          @click="closeCheckout()"
          style="margin-top;: -10pt"
        />
      </div>
      <q-separator />

      <div class="bg-grey-3 q-pr-sm q-pl-sm">
        <q-scroll-area
          :visible="getCheckoutData.length > 2"
          :class="{
            'q-pr-xs q-pl-xs': getCheckoutData.length > 2,
          }"
          class="scroll-height"
          :bar-style="barStyle"
          :thumb-style="thumbStyle"
        >
          <template v-for="(el, i) in getCheckoutData" :key="i">
            <checkout-item :product="el" class="q-mb-sm q-mt-sm" />
          </template>
        </q-scroll-area>
      </div>

      <q-separator />
      <div class="q-mt-lg">
        <p
          v-if="getCheckoutData.length > 0"
          style="font-size: 8pt; cursor: pointer;"
          class="text-primary q-mt-sm q-mb-sm text-center"
          @click="clearAndClose()"
        >
          Limpar carrinho
        </p>
        <q-btn
          dense
          color="black"
          class="full-width"
          label="Copiar carrinho"
          style="font-size: 10pt;"
          :disable="getCheckoutData.length === 0"
        />
      </div>
      <div class="q-mt-md">
        <span class="text-grey-8">Subtotal: </span>
        <span class="text-red-7">{{
          toMoneyLabel(getCheckoutDataSubTotal)
        }}</span>
      </div>
    </q-card>
  </q-page-sticky>
</template>

<script>
import { createNamespacedHelpers } from "vuex-composition-helpers";
import { toMoneyLabel } from "@/shared/helpers/numbersManipulation";
import { notifySuccess } from "@/shared/helpers/notify";
import CheckoutItem from "./CheckoutItem.vue";
import { ref } from "vue";

const { useGetters, useActions } = createNamespacedHelpers("products");

export default {
  name: "ProductsCheckout",

  components: { CheckoutItem },

  props: {
    products: {
      type: Array,
      required: true,
    },
  },

  setup() {
    const slide = ref(`slide-0`);

    const { getCheckoutData, getCheckoutDataSubTotal } = useGetters([
        "getCheckoutData",
        "getCheckoutDataSubTotal",
      ]),
      { clearCheckoutData, closeCheckoutSide } = useActions([
        "clearCheckoutData",
        "closeCheckoutSide",
      ]);

    const closeCheckout = () => closeCheckoutSide();

    const clearAndClose = () => {
      clearCheckoutData();
      closeCheckoutSide();
      notifySuccess("Carrinho limpo com sucesso!");
    };

    return {
      slide,
      getCheckoutData,
      clearCheckoutData,
      getCheckoutDataSubTotal,
      barStyle: {
        right: "0px",
        width: "2px",
      },
      thumbStyle: {
        right: "0px",
        width: "2px",
      },
      toMoneyLabel,
      closeCheckout,
      clearAndClose,
    };
  },
};
</script>

<style lang="scss" scoped>
.clear-btn {
  font-size: 10pt;
}
.p-description {
  margin: 9px 0 0;
  color: #28283b;
  text-align: center;
  font-weight: 300;
  transition: color 1s;
  flex: 1;
  padding: 5px;
  font-size: 9pt;
}
@media (min-width: 1820px) {
  .scroll-height {
    height: 70vh;
  }
}

@media (max-width: 1820px) {
  .scroll-height {
    height: 60vh;
  }
}
</style>
