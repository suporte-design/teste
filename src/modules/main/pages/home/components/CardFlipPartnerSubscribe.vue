<template>
  <q-card flat class="default-rounded card-border" style="min-height: 300px">
    <div class="q-pr-md q-pl-md text-center">
      <img
        :src="data.logo_foto_link"
        :class="{
          'q-mt-xl': !isMobile,
          'q-mt-md': isMobile,
        }"
        style="height: 4.5em"
      />
      <q-item-label lines="3" class="text-justify q-mt-lg q-mb-sm">
        <div
          class="text-uppercase text-weight-bolder text-center"
          style="font-size: 14pt"
        >
          {{ data.nome }}
        </div>

        <div class="q-mt-md">
          {{
            data.biography
              ? data.biography
              : $t("dashboard.flip.cards.no_biography", { company: data.nome })
          }}
        </div>
      </q-item-label>
    </div>

    <ModalFlipPartnerSubscribe
      :data="data"
      @close="modal = false"
      v-model="modal"
    />
  </q-card>
  <div class="q-pa-sm" style="margin-top: -65px">
    <q-card-actions class="row q-col-gutter-sm" v-if="!isMobile">
      <div class="col-6" v-if="hasLinkStore()">
        <q-btn
          color="blue-8"
          v-close-popup
          icon="store"
          :label="$t('Ver Loja')"
          class="full-width"
          @click="redirectToStore"
        />
      </div>
      <div
        class="col-6"
        :class="{
          'col-12': !hasLinkStore(),
          'col-6': hasLinkStore(),
        }"
      >
        <q-btn
          color="black"
          label="Inscrever-se"
          class="full-width"
          @click="modal = true"
        />
      </div>
    </q-card-actions>
    <q-card-actions
      class="row q-col-gutter-sm"
      style="margin-top: -50px"
      v-else
    >
      <div class="col-12" v-if="hasLinkStore()">
        <q-btn
          color="blue-8"
          v-close-popup
          icon="store"
          :label="$t('Ver Loja')"
          class="full-width"
          @click="redirectToStore"
        />
      </div>
      <div class="col-12">
        <q-btn
          color="black"
          label="Inscrever-se"
          class="full-width"
          @click="modal = true"
        />
      </div>
    </q-card-actions>
  </div>
</template>

<script>
import ModalFlipPartnerSubscribe from "./ModalFlipPartnerSubscribe.vue";
import { useGetters } from "vuex-composition-helpers";
import { defineComponent, ref } from "vue";
import { useQuasar } from "quasar";

export default defineComponent({
  name: "CardFlipPartnerSubscribe",

  components: {
    ModalFlipPartnerSubscribe,
  },

  props: {
    data: {
      type: Object,
      required: true,
    },
  },

  setup(props) {
    const modal = ref(false),
      in_request = ref(false);

    const $q = useQuasar();
    const isMobile = $q.screen.width < 700;

    const { partner } = useGetters({
      partner: "partner/getPartner",
    });

    const hasLinkStore = () => {
      if (!props.data.parameters) return false;
      return props.data.parameters.find((p) => p.varp == "link_store");
    };

    const redirectToStore = () => {
      const param = hasLinkStore(),
        link = param.value.split("?")[0];

      window.open(link, "_blank");
    };

    return {
      modal,
      partner,
      isMobile,
      in_request,
      hasLinkStore,
      redirectToStore,
    };
  },
});
</script>

<style lang="scss" scoped>
.card-border {
  border: 1px solid #5a5a5a;
}
</style>
