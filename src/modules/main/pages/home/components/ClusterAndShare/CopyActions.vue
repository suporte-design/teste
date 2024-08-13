<template>
  <q-btn
    outline
    color="black"
    class="q-pa-sm"
    icon="sell"
    icon-right="content_copy"
    :class="{
      'full-width': $q.screen.width <= 800,
    }"
    :label="getVoucher.number"
    v-if="displaysClusteredParts?.show_cupom && Object.keys(getVoucher).length"
    @click="copy(getVoucher.number)"
  />
  <q-btn
   v-if="displaysClusteredParts?.show_store"
    outline
    color="black"
    class="q-pa-sm"
    icon="store"
    icon-right="more_vert"
    :class="{
      'q-ml-sm': $q.screen.width > 800,
      'full-width q-mt-sm': $q.screen.width <= 800,
    }"
    label="Sua loja"
  >
  <q-menu>
    <card-store 
      v-if="link_store" 
      :is_cluster="true" 
      :show_qrcode="displaysClusteredParts?.show_qrcode" 
      :link_store="link_store" 
      offe
    />
  </q-menu>
</q-btn>
</template>

<script setup>

import { createNamespacedHelpers } from "vuex-composition-helpers";
import CardStore from "@/modules/main/views/card-store";
// import QrcodeMyStore from "./qrcode-my-store.vue";
import { notifySuccess } from "@/shared/helpers/notify";
import { copyToClipboard } from "quasar";
import { defineProps } from "vue";


// const qrcodeMyStore = () => {
//   $q.dialog({
//     component: QrcodeMyStore,
//     componentProps: {
//       linkStore: props.link_store
//     }
//   })
// };

defineProps({
  displaysClusteredParts: {
    type: Object,
    required: true
  }
})

const { useGetters } = createNamespacedHelpers("home");
const partnerStore = createNamespacedHelpers("partner");

const { getVoucher } = useGetters(["getVoucher"]);

const { link_store } = partnerStore.useGetters({
  link_store: "getStoreLink",
});

const copy = (value) => {
  notifySuccess("Copiado para a área de transferência");
  copyToClipboard(value);
};
</script>
