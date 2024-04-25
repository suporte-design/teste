<template>
  <q-dialog persistent>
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
          v-html="
            data.biography
              ? data.biography
              : $t('dashboard.flip.subscribe_msg', { name: data.nome })
          "
        />
      </q-card-section>
      <q-card-actions align="right" v-if="showActions">
        <q-btn flat color="black" v-close-popup :label="$t('global.cancel')" />
        <q-btn
          color="black"
          :loading="in_request"
          :label="$t('global.confirm')"
          @click="subscribePartner(data.slug)"
        />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script>
import { useActions } from "vuex-composition-helpers";
import { notifySuccess } from "@/shared/helpers/notify";
import { defineComponent, ref } from "vue";

export default defineComponent({
  name: "ModalFlipPartnerSubscribe",

  props: {
    data: {
      type: Object,
      required: true,
    },
    showActions: {
      type: Boolean,
      default: true,
    },
  },

  emits: ["close"],

  setup(props, { emit }) {
    const in_request = ref(false);

    const {
      subscribe,
      fetchCompaniesList,
      handleDashboardServices,
      fetchCompaniesRegisteredList,
    } = useActions({
      subscribe: "home/fetchSubscribePartner",
      fetchCompaniesList: "home/fetchCompaniesList",
      handleDashboardServices: "home/handleDashboardServices",
      fetchCompaniesRegisteredList: "home/fetchCompaniesRegisteredList",
    });

    const subscribePartner = (slug_parent) => {
      in_request.value = true;
      subscribe({ slug_parent, utm_source: "flipnet" }).then(() => {
        notifySuccess("Inscrição realizada com sucesso!");
        emit("close");
        in_request.value = false;

        Promise.all([
          fetchCompaniesRegisteredList(),
          fetchCompaniesList(),
          handleDashboardServices(),
        ]);
      });
    };

    return {
      in_request,
      subscribePartner,
    };
  },
});
</script>
