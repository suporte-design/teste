<template>
  <q-card flat class="default-rounded">
    <q-card-section class="row">
      <q-space />
      <q-btn dense flat icon="add" color="black" @click="modal = true">
        <q-tooltip>
          {{ $t("dashboard.flip.cards.subscribe") }}
        </q-tooltip>
      </q-btn>
    </q-card-section>
    <div class="q-pr-md q-pl-md text-center">
      <img :src="data.logo_foto_link" />
      <q-item-label lines="3" class="text-justify">{{
        "data.description"
      }}</q-item-label>
    </div>

    <!-- Modal -->
    <q-dialog v-if="modal" v-model="modal" persistent>
      <q-card>
        <q-bar class="bg-black">
          <q-space />
          <q-btn dense flat color="white" icon="close" v-close-popup>
            <q-tooltip>{{ $t("global.close") }}</q-tooltip>
          </q-btn>
        </q-bar>
        <q-card-section>
          <div class="q-pr-md q-pl-md text-center">
            <img :src="data.logo_foto_link" />
          </div>
          <div
            class="text-justify bg-grey-3 q-mt-md q-mb-md q-pa-md"
            v-html="$t('dashboard.flip.subscribe_msg', { name: data.nome })"
          />
        </q-card-section>
        <q-card-actions align="right">
          <q-btn
            flat
            color="black"
            v-close-popup
            :label="$t('global.cancel')"
          />
          <q-btn color="black" :label="$t('global.confirm')" />
        </q-card-actions>
      </q-card>
    </q-dialog>
  </q-card>
</template>

<script>
import { useGetters } from "vuex-composition-helpers";
import { defineComponent, ref } from "vue";

export default defineComponent({
  name: "CardFlipPartnerSubscribe",

  props: {
    data: {
      type: Object,
      required: true,
    },
  },

  setup() {
    const modal = ref(false);

    const { partner } = useGetters({
      partner: "partner/getPartner",
    });

    return { modal, partner };
  },
});
</script>
