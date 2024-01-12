<template>
  <q-page-sticky
    position="top-right"
    :offset="[18, 18]"
    style="z-index: 99999; margin-top: 0; margin-right: 0;"
  >
    <q-card class="bg-white q-pa-sm" style="width: 210px; height: 100vh;">
      <div class="row">
        <div style="font-size: 10pt" class="text-uppercase text-grey-8">
          carrinho<br /><span style="font-size: 9pt"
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
          ><div v-if="showCards">
            <template
              v-for="(el, i) in getCheckoutData"
              :key="`${i}-checkout-item`"
            >
              <checkout-item
                :product="el"
                class="q-mb-sm q-mt-sm"
                @updateQuantity="loadCards()"
              />
            </template>
          </div>
          <div class="q-pa-md" v-else>
            <div class="text-center">
              <q-spinner color="grey" size="3em" />
            </div>
          </div>
        </q-scroll-area>
      </div>

      <q-separator />
      <div class="q-mt-lg">
        <p
          v-if="getCheckoutData.length > 0"
          style="font-size: 10pt; cursor: pointer;"
          class="text-red q-mt-sm q-mb-sm text-center"
          @click="clearAndClose()"
        >
          Limpar carrinho
        </p>
        <q-btn
          dense
          color="black"
          class="full-width"
          icon="computer"
          label="Acessar"
          style="font-size: 10pt;"
          @click="generateLink('access')"
          :loading="in_request_access"
          :disable="getCheckoutData.length === 0"
        />

        <q-btn
          dense
          color="primary"
          class="copy-btn full-width q-mt-sm"
          icon="content_copy"
          label="Copiar"
          style="font-size: 10pt;"
          @click="generateLink('copy')"
          :loading="in_request_copy"
          :disable="getCheckoutData.length === 0"
        />
      </div>
      <div class="q-mt-md">
        <span class="text-grey-8">Subtotal: </span>
        <span class="text-blue-7">{{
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
import ClipboardJS from "clipboard";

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
    const slide = ref(`slide-0`),
      showCards = ref(true),
      in_request_access = ref(false),
      in_request_copy = ref(false);

    const {
        getCheckoutData,
        getCheckoutDataSubTotal,
        getCheckoutLink,
      } = useGetters([
        "getCheckoutData",
        "getCheckoutDataSubTotal",
        "getCheckoutLink",
      ]),
      {
        clearCheckoutData,
        closeCheckoutSide,
        fetchGenerateCheckoutLink,
      } = useActions([
        "clearCheckoutData",
        "closeCheckoutSide",
        "fetchGenerateCheckoutLink",
      ]);

    const closeCheckout = () => closeCheckoutSide();

    const clearAndClose = () => {
      clearCheckoutData();
      closeCheckoutSide();
      notifySuccess("Carrinho limpo com sucesso!");
    };

    const generateLink = (type) => {
      if (type === "copy") in_request_copy.value = true;
      else in_request_access.value = true;

      const payload = {
        products: getCheckoutData.value.map((e) => ({
          sku: e.prod_ref,
          quantity: e.quantity,
        })),
        subtotal: getCheckoutDataSubTotal.value,
      };

      fetchGenerateCheckoutLink(payload)
        .then(() => {
          if (type === "copy") copyLink();
          else accessLink();
        })
        .finally(() => {
          if (type === "copy") in_request_copy.value = false;
          else in_request_access.value = false;
        });
    };

    const copyLink = () => {
      const checkoutLink = getCheckoutLink.value;

      const clipboard = new ClipboardJS(".copy-btn", {
        text: () => checkoutLink,
      });

      clipboard.on("success", () => {
        clipboard.destroy();
        notifySuccess("Link copiado com sucesso!");
      });

      clipboard.on("error", () => {
        clipboard.destroy();
        notifySuccess("Erro ao copiar link!");
      });
    };

    const accessLink = () => {
      const checkoutLink = getCheckoutLink.value;

      // Cria um elemento de link temporário
      const tempLink = document.createElement("a");
      tempLink.href = checkoutLink;
      tempLink.target = "_blank";
      tempLink.rel = "noopener noreferrer"; // Adiciona esses atributos para segurança no Safari

      // Adiciona o link temporário ao corpo do documento (necessário para o Safari)
      document.body.appendChild(tempLink);

      // Simula o clique no link
      tempLink.click();

      // Remove o link temporário após um pequeno intervalo de tempo (opcional)
      setTimeout(() => {
        document.body.removeChild(tempLink);
      }, 100);
    };

    const loadCards = () => {
      showCards.value = false;
      setTimeout(() => (showCards.value = true), 100);
    };

    return {
      loadCards,
      barStyle: {
        right: "0px",
        width: "2px",
      },
      thumbStyle: {
        right: "0px",
        width: "2px",
      },

      // ------------------------
      slide,
      showCards,
      toMoneyLabel,
      in_request_access,
      in_request_copy,
      getCheckoutData,
      clearCheckoutData,
      getCheckoutDataSubTotal,

      closeCheckout,
      clearAndClose,
      generateLink,
      copyLink,
      accessLink,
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
