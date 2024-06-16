<template>
  <q-dialog>
    <q-card width-container class="q-pa-lg">
      <div class="row justify-center q-mt-sm">
        <pre>{{ getClusterPartnerInfo }}</pre>
      </div>
      <q-card-actions
        class="row justify-center"
        style="width: 100%; padding-top: 1rem"
      >
        <q-btn :label="$t('global.close')" v-close-popup />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script setup>
import { createNamespacedHelpers } from "vuex-composition-helpers";

const { useGetters } = createNamespacedHelpers("home");

const { getClusterPartnerInfo } = useGetters(["getClusterPartnerInfo"]);
</script>
