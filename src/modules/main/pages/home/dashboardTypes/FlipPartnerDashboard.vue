<template>
  <div>
    <dash-title class="q-mb-lg" />

    <q-carousel
      animated
      infinite
      v-model="slide_header"
      :arrows="getPublicHeader.length > 1"
      v-if="getPublicHeader.length"
      :style="$q.screen.width > 900 ? `height: 38vh;` : ''"
    >
      <q-carousel-slide
        :name="1"
        :key="i"
        :img-src="item.value"
        v-for="(item, i) in getPublicHeader"
      />
    </q-carousel>

    <div class="q-mb-lg">
      <pending-docs />
    </div>

    <page-title
      class="q-pl-lg dash-title"
      :title="$t('dashboard.flip.my_companies')"
    />
    <div v-if="in_request_active">
      <carousel-multi-itens-component
        class="q-mt-lg"
        :item-name="'CardFlipPartnerActive'"
        :data="getCompaniesRegisteredList"
        :group-size="
          $q.screen.width > 1200
            ? 4
            : $q.screen.width < 1200 && $q.screen.width > 900
            ? 3
            : 1
        "
        :group-grid="
          $q.screen.width > 1200
            ? 'col-md-3'
            : $q.screen.width < 1200 && $q.screen.width > 900
            ? 'col-md-4'
            : 'col-md-12'
        "
        v-if="getCompaniesRegisteredList.length"
      />
      <div
        v-else
        class="full-width q-pa-xl q-ma-md full-height text-center bg-white no_data_side"
        v-html="$t('dashboard.flip.not_participate')"
      />
    </div>
    <card-flip-partner-skeleton v-else class="q-mt-lg" />

    <page-title
      class="q-pl-lg dash-title"
      :title="$t('dashboard.flip.opportunities')"
    />
    <div v-if="in_request_register">
      <carousel-multi-itens-component
        class="q-mt-lg"
        :item-name="'CardFlipPartnerSubscribe'"
        :data="getCompaniesList"
        :group-size="
          $q.screen.width > 1200
            ? 4
            : $q.screen.width < 1200 && $q.screen.width > 900
            ? 3
            : 1
        "
        :group-grid="
          $q.screen.width > 1200
            ? 'col-md-3'
            : $q.screen.width < 1200 && $q.screen.width > 900
            ? 'col-md-4'
            : 'col-md-12'
        "
        v-if="getCompaniesList.length"
      />
      <div
        v-else
        class="full-width q-pa-xl q-ma-md full-height text-center bg-white no_data_side"
        v-html="$t('dashboard.flip.no_opportunities')"
      />
    </div>
    <card-flip-partner-subscribe-skeleton v-else class="q-mt-xl" />

    <div
      class="row full-height"
      :class="{ 'q-col-gutter-lg': $q.screen.width > 900 }"
    >
      <div class="col-12 col-md-8">
        <div
          class="bg-white full-height img-container"
          v-if="Object.keys(getFlipThumb).length"
        >
          <q-img :src="getFlipThumb.value" />
        </div>
        <div
          class="bg-white full-height img-container"
          v-else
          v-html="$t('dashboard.img_no_content')"
        />
      </div>
      <div
        class="col-12 col-md-4"
        :class="{ 'q-mt-lg': $q.screen.width < 900 }"
      >
        <invite class="full-height default-card-border" />
      </div>
    </div>

    <div class="q-mt-xl" v-if="in_request_mission">
      <page-title
        class="q-pl-lg dash-title"
        :title="$t('dashboard.flip.last_missions')"
      />
      <div class="row">
        <div class="col-12 col-md-3 q-mt-xl">
          <div
            class="q-mt-lg text-weight-bold "
            style="font-size: 20pt;"
            v-html="$t('menu.missions')"
          />
          <div
            class="text-justify q-mt-md q-mb-md q-mr-lg"
            v-html="$t('dashboard.flip.missions_msg')"
          />
          <q-btn label="Ver mais" color="black" @click="redirect()" />
        </div>
        <div
          v-if="getPublicMissionsFlipDash.length"
          class="col-12 col-md-9 row dash-grid full-height"
          :class="{ 'q-col-gutter-md': $q.screen.width > 900 }"
        >
          <carousel-multi-itens-component
            :data="getPublicMissionsFlipDash"
            :isFullHeight="false"
            :group-size="
              $q.screen.width > 1200
                ? 4
                : $q.screen.width < 1200 && $q.screen.width > 900
                ? 3
                : 1
            "
            :group-grid="
              $q.screen.width > 1200
                ? 'col-md-3'
                : $q.screen.width < 1200 && $q.screen.width > 900
                ? 'col-md-4'
                : 'col-md-12'
            "
            :item-name="'CardFlipPartnerMission'"
          />
        </div>
        <div v-else class="col-12 col-md-9 q-ml-auto row dash-grid">
          <div
            class="full-width full-height q-mt-md  text-center bg-white no_data_side"
            v-html="$t('dashboard.flip.missions_not_found')"
          />
        </div>
      </div>
    </div>
  </div>
  <share-flipnet-component />
</template>

<script>
import CardFlipPartnerSubscribeSkeleton from "../skeleton/CardFlipPartnerSubscribeSkeleton.vue";
import CardFlipPartnerSkeleton from "../skeleton/CardFlipPartnerSkeleton.vue";

import CarouselMultiItensComponent from "../components/CarouselMultiItensComponent.vue";
import ShareFlipnetComponent from "../components/ShareFlipnetComponent.vue";

import PageTitle from "@/modules/main/components/page-title";
import PendingDocs from "../components/pending-docs";
import Invite from "../components/invite";

import { createNamespacedHelpers } from "vuex-composition-helpers";
import { ref, defineComponent, onMounted } from "vue";
import { useQuasar } from "quasar";

const partnerNamespace = createNamespacedHelpers("partner"),
  missionNamespace = createNamespacedHelpers("missions"),
  homeNamespace = createNamespacedHelpers("home");

export default defineComponent({
  name: "FlipPartnerDashboard",

  components: {
    Invite,
    PageTitle,
    PendingDocs,
    ShareFlipnetComponent,
    CardFlipPartnerSkeleton,
    CarouselMultiItensComponent,
    CardFlipPartnerSubscribeSkeleton,
  },

  setup() {
    const q = useQuasar(),
      in_request_active = ref(false),
      in_request_register = ref(false),
      in_request_mission = ref(false);

    const { partner, logo } = partnerNamespace.useGetters({
      partner: "getPartner",
      logo: "getPartnerParentLogo",
    });

    const {
        getPublicMissionsFlipDash,
        getPublicHeader,
      } = missionNamespace.useGetters([
        "getPublicMissionsFlipDash",
        "getPublicHeader",
      ]),
      { fetchPublicMissions, fetchPublicHeader } = missionNamespace.useActions([
        "fetchPublicMissions",
        "fetchPublicHeader",
      ]);

    const {
        getFlipThumb,
        getCompaniesList,
        getCompaniesRegisteredList,
      } = homeNamespace.useGetters([
        "getFlipThumb",
        "getCompaniesList",
        "getCompaniesRegisteredList",
      ]),
      {
        fetchCompaniesList,
        fetchFlipThumb,
        fetchCompaniesRegisteredList,
      } = homeNamespace.useActions([
        "fetchCompaniesList",
        "fetchFlipThumb",
        "fetchCompaniesRegisteredList",
      ]);

    const redirect = () => window.open(`/missions`, "_blank");

    onMounted(() => {
      fetchPublicHeader({
        target:
          q.screen.width < 900 ? "mission_header_mobile" : "mission_header",
      });

      fetchFlipThumb({
        target:
          q.screen.width < 900
            ? "partner_flipnet_thumb_mobile"
            : "partner_flipnet_thumb",
      });

      fetchPublicMissions({ vigente: true }).then(
        () => (in_request_mission.value = true)
      );

      fetchCompaniesList().then(() => (in_request_active.value = true));
      fetchCompaniesRegisteredList().then(
        () => (in_request_register.value = true)
      );
    });

    return {
      in_request_mission,
      in_request_active,
      in_request_register,

      logo,
      partner,

      slide: ref(1),
      slide_header: ref(1),

      getFlipThumb,
      getPublicHeader,
      getCompaniesList,
      getPublicMissionsFlipDash,
      getCompaniesRegisteredList,
      redirect,
    };
  },
});
</script>

<style lang="scss" scoped>
.img-container {
  display: flex;
  align-items: center;
  justify-content: center;
}

.dash-title {
  margin-bottom: -20px;
}

.dash-grid {
  padding-top: 35px;
}

.no_data_side {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 280px !important;
}

@media screen and (max-width: 900px) {
  .dash-grid {
    [class*="col-"] {
      width: 100%;
    }
  }
  .no_data_side {
    height: 300px !important;
    font-size: 15pt !important;
  }
}
</style>
