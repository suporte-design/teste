<template>
  <q-btn
    dense
    label="detalhes"
    color="black"
    class="q-pa-sm default-rounded"
    @click="modal = true"
    style="font-size: 7pt !important;"
  />
  <q-dialog v-if="modal" v-model="modal" persistent style="min-width: ;">
    <q-card>
      <q-bar class="bg-black">
        <q-space />
        <q-btn dense flat color="white" icon="close" v-close-popup>
          <q-tooltip>{{ $t("global.close") }}</q-tooltip>
        </q-btn>
      </q-bar>
      <q-card-section>
        <div
          v-if="verifyIfIsSubscribed(data.partner.slug)"
          class="text-justify bg-grey-3 q-mt-md q-mb-md q-pa-md"
          v-html="
            `Você será redirecionado para a página de detalhes dessa missão, para isso realizaremos seu login no programa na qual ela pertence.`
          "
        />
        <div
          v-else
          class="text-justify bg-grey-3 q-mt-md q-mb-md q-pa-md"
          v-html="
            `Verificamos que você não está cadastrado no programa <b>${data.partner.nome}</b>.<br/>Caso deseje prosseguir, você deve realizar o cadastro na área <b>Programas</b>.`
          "
        />
      </q-card-section>
      <q-card-actions align="right">
        <template v-if="verifyIfIsSubscribed(data.partner.slug)">
          <q-btn
            flat
            color="black"
            v-close-popup
            :label="$t('global.cancel')"
          />
          <q-btn
            color="black"
            :loading="in_request"
            :label="$t('global.continue')"
            @click="login(data.partner.slug)"
          />
        </template>
        <template v-else>
          <q-btn flat color="black" v-close-popup :label="$t('global.close')" />
        </template>
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script>
import { createNamespacedHelpers, useGetters } from "vuex-composition-helpers";
import { defineComponent, ref } from "vue";

const authNamespace = createNamespacedHelpers("auth"),
  viewsNamespace = createNamespacedHelpers("views");

export default defineComponent({
  name: "CantSubsOnMission",

  props: {
    data: {
      type: Object,
      required: true,
    },
  },

  setup() {
    const modal = ref(false),
      in_request = ref(false);

    const { partner, getCompaniesRegisteredList } = useGetters({
      partner: "partner/getPartner",
      getCompaniesRegisteredList: "home/getCompaniesRegisteredList",
    });

    const { signInByDashboard } = authNamespace.useActions([
        "signInByDashboard",
      ]),
      { fetchAlcadas } = viewsNamespace.useActions(["fetchAlcadas"]);

    const login = (slug) => {
      in_request.value = true;
      signInByDashboard({ slug })
        .then(() => fetchAlcadas())
        .finally(() => (in_request.value = false));
    };

    const verifyIfIsSubscribed = (slug) =>
      getCompaniesRegisteredList.value.filter((el) => el.slug == slug).length;

    return {
      modal,
      partner,
      in_request,
      getCompaniesRegisteredList,
      login,
      verifyIfIsSubscribed,
    };
  },
});
</script>
