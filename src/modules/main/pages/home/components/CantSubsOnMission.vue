<template>
  <q-btn
    dense
    label="detalhes"
    color="black"
    class="q-pa-sm default-rounded btn-details"
    @click="modal = true"
  />
  <q-dialog v-if="modal" v-model="modal" persistent style="min-width: 500px;">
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
          v-html="$t('dashboard.redirect_alert')"
        />
        <div v-else class="text-justify bg-grey-3 q-mt-md q-mb-md q-pa-md">
          <div class="text-red text-center q-mb-sm" style="font-size: 2.5em">
            <q-icon name="warning" />
          </div>
          <span
            v-html="
              $t('dashboard.cant_subs_alert', { programa: data.partner.nome })
            "
          />
        </div>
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
            @click="login(data.partner.slug, data.slug)"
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

const authNamespace = createNamespacedHelpers("auth");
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
    ]);

    const login = (slug, missionSlug) => {
      signInByDashboard({
        slug,
        path: `/${slug}/redirect/mission#${missionSlug}`,
      });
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

<style lang="scss">
@media screen and (max-width: 800px) {
  .btn-details {
    font-size: 8pt !important;
  }
}
</style>
