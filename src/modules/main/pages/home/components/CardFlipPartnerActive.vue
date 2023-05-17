<template>
  <q-card flat class="default-rounded">
    <q-card-section class="text-center">
      <q-badge outline rounded color="green" class="q-pa-sm">
        {{ "Aprovado" }}
      </q-badge>
    </q-card-section>
    <div class="q-pr-md q-pl-md text-center">
      <img :src="data.logo_foto_link" />
      <q-item-label lines="3" class="text-justify">{{
        "data.description"
      }}</q-item-label>
    </div>

    <q-card-actions align="right">
      <q-btn dense flat icon="delete" color="red">
        <q-tooltip>
          {{ $t("dashboard.flip.cards.exit") }}
        </q-tooltip>
      </q-btn>
      <q-btn
        dense
        flat
        color="black"
        icon="open_in_new"
        @click="redirect(data.slug)"
      >
        <q-tooltip>
          {{ $t("dashboard.flip.cards.access") }}
        </q-tooltip>
      </q-btn>
    </q-card-actions>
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
    const redirect = (slug) => window.open(`/${slug}/login`, "_blank");

    return { redirect };
  },
});
</script>
