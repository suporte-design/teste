<template>
  <q-btn
    outline
    color="black"
    class="q-pa-sm"
    icon="sell"
    icon-right="content_copy"
    :size="$q.screen.width > 800 ? 'sm' : 'md'"
    :class="{
      'full-width': $q.screen.width <= 800,
    }"
    :label="getVoucher.number"
    v-if="Object.keys(getVoucher).length"
    @click="copy(getVoucher.number)"
  />
  <q-btn
    outline
    color="black"
    class="q-pa-sm"
    icon="store"
    icon-right="content_copy"
    :size="$q.screen.width > 800 ? 'sm' : 'md'"
    :class="{
      'q-ml-sm': $q.screen.width > 800,
      'full-width q-mt-sm': $q.screen.width <= 800,
    }"
    :label="partner_slug"
    @click="copy(link_store)"
  />
</template>

<script setup>
import { createNamespacedHelpers } from "vuex-composition-helpers";
import { notifySuccess } from "@/shared/helpers/notify";
import { copyToClipboard } from "quasar";

const { useGetters } = createNamespacedHelpers("home");
const partnerStore = createNamespacedHelpers("partner");
const authStore = createNamespacedHelpers("auth");

const { getVoucher } = useGetters(["getVoucher"]);

const { link_store } = partnerStore.useGetters({
  link_store: "getStoreLink",
});

const { partner_slug } = authStore.useGetters({
  partner_slug: "userSlug",
});

const copy = (value) => {
  notifySuccess("Copiado para a área de transferência");
  copyToClipboard(value);
};
</script>
