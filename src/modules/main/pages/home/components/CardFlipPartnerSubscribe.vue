<template>
  <q-card flat>
    <q-card-section class="row">
      <q-space />
      <q-btn dense flat icon="add" color="black" />
    </q-card-section>
    <div class="q-pr-md q-pl-md text-center">
      <img :src="data.image" />
      <q-item-label lines="3" class="text-justify">{{
        data.description
      }}</q-item-label>
    </div>
    <q-card-section class="row">
      <q-space />
      <q-btn dense flat icon="delete" color="red" />
    </q-card-section>
  </q-card>
</template>

<script>
import { defineComponent } from "vue";

export default defineComponent({
  name: "CardFlipPartnerSubscribe",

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
