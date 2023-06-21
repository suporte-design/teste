<template>
  <q-card flat class="default-rounded">
    <q-item>
      <q-item-section avatar>
        <img style="width: 60px;" :src="data.partner.logo_foto_link" />
      </q-item-section>

      <q-item-section>
        <q-item-label>{{ data.partner.nome }}</q-item-label>
        <q-item-label caption lines="3">{{
          data.short_description
        }}</q-item-label>
      </q-item-section>
    </q-item>
    <img
      :src="
        data.asset ? data.asset.url : 'https://via.placeholder.com/1280x720'
      "
      class="q-pr-md q-pl-md"
      :ratio="16 / 9"
    />
    <q-card-section class="row">
      <q-badge color="grey">
        <span
          ><q-icon name="event" /> {{ ` ${formatFullDate(data.end_at)}` }}</span
        >
      </q-badge>
      <q-space />
      <q-btn
        dense
        label="detalhes"
        color="black"
        @click="redirect(data.slug)"
      />
    </q-card-section>
  </q-card>
</template>

<script>
import { formatFullDate } from "@/shared/helpers/numbersManipulation";
import { defineComponent } from "vue";

export default defineComponent({
  name: "CardFlipPartnerMission",

  props: {
    data: {
      type: Object,
      required: true,
    },
  },

  setup() {
    const redirect = (slug) => window.open(`/public/mission/${slug}`, "_blank");

    return { redirect, formatFullDate };
  },
});
</script>
