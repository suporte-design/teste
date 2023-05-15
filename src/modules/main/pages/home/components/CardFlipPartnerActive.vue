<template>
  <q-card flat class=" full-height">
    <q-card-section class="text-center ">
      <q-badge outline rounded color="green" class="q-pa-sm">
        {{ "Aprovado" }}
      </q-badge>
    </q-card-section>
    <div class="q-pr-md q-pl-md text-center">
      <img :src="data.image" />
      <q-item-label lines="3" class="text-justify">{{
        data.description
      }}</q-item-label>
    </div>
    <q-card-section class="row">
      <q-space />
      <q-btn dense flat icon="open_in_new" color="black" />
    </q-card-section>
  </q-card>
</template>

<script>
import { defineComponent } from "vue";

export default defineComponent({
  name: "CardFlipPartnerActive",

  props: {
    data: {
      type: Object,
      required: true,
    },
  },

  setup() {
    return {};
  },
});
</script>
