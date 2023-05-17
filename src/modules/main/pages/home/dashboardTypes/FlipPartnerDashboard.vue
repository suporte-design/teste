<template>
  <div>
    <dash-title class="q-mb-lg" />

    <q-carousel
      animated
      v-model="slide_header"
      :arrows="getPublicHeader.length > 1"
      infinite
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
    <carousel-multi-itens-component
      v-if="in_request_active"
      :data="getCompaniesRegisteredList"
      :group-size="$q.screen.width > 900 ? 4 : 1"
      :item-name="'CardFlipPartnerActive'"
      class="q-mt-lg"
    />
    <card-flip-partner-skeleton v-else class="q-mt-lg" />

    <page-title
      class="q-pl-lg dash-title"
      :title="$t('dashboard.flip.opportunities')"
    />
    <carousel-multi-itens-component
      v-if="in_request_register"
      :data="getCompaniesList"
      :group-size="$q.screen.width > 900 ? 4 : 1"
      :item-name="'CardFlipPartnerSubscribe'"
      class="q-mt-lg"
    />
    <card-flip-partner-subscribe-skeleton v-else class="q-mt-xl" />

    <div
      class="row full-height"
      :class="{ 'q-col-gutter-lg': $q.screen.width > 900 }"
    >
      <div class="col-12 col-md-8">
        <div class="bg-white full-height img-container">
          <q-img src="./banner-teste.png" />
        </div>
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
        <div class="col-12 col-lg-2 q-mt-xl">
          <div
            class="q-mt-lg text-weight-bold"
            style="font-size: 20pt;"
            v-html="$t('menu.missions')"
          />
          <div
            class="text-justify q-mt-md q-mb-md"
            v-html="$t('dashboard.flip.missions_msg')"
          />
          <q-btn label="Ver mais" color="black" @click="redirect()" />
        </div>
        <div
          v-if="getPublicMissionsFlipDash.length"
          class="col-12 col-lg-10 row dash-grid full-height"
          :class="{ 'q-col-gutter-md': $q.screen.width > 900 }"
        >
          <carousel-multi-itens-component
            :data="getPublicMissionsFlipDash"
            :isFullHeight="false"
            :group-size="$q.screen.width > 900 ? 4 : 1"
            :group-grid="$q.screen.width > 900 ? 'col-md-3' : 'col-md-12'"
            :item-name="'CardFlipPartnerMission'"
          />
        </div>
        <div v-else class="col-12 col-md-9 q-ml-auto row dash-grid">
          <div
            class="full-width q-mt-md full-height text-center default-rounded bg-white"
            style="display: flex; align-items: center; justify-content: center;"
            v-html="$t('dashboard.flip.missions_not_found')"
          />
        </div>
      </div>
    </div>
  </div>

  <q-page-sticky position="right" class="page-sticky" :offset="[18, 18]">
    <q-fab icon="thumb_up" direction="left" color="black">
      <q-fab-action color="black" icon="fab fa-facebook" />
      <q-fab-action color="black" icon="fab fa-whatsapp" />
      <q-fab-action color="black" icon="fab fa-twitter" />
    </q-fab>
  </q-page-sticky>
</template>

<script>
import CardFlipPartnerSubscribeSkeleton from "../skeleton/CardFlipPartnerSubscribeSkeleton.vue";
import CardFlipPartnerSkeleton from "../skeleton/CardFlipPartnerSkeleton.vue";

import CarouselMultiItensComponent from "../components/CarouselMultiItensComponent.vue";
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
        getCompaniesList,
        getCompaniesRegisteredList,
      } = homeNamespace.useGetters([
        "getCompaniesList",
        "getCompaniesRegisteredList",
      ]),
      {
        fetchCompaniesList,
        fetchCompaniesRegisteredList,
      } = homeNamespace.useActions([
        "fetchCompaniesList",
        "fetchCompaniesRegisteredList",
      ]);

    const redirect = () => window.open(`/missions`, "_blank");

    onMounted(() => {
      fetchPublicHeader({
        target: q.platform.is.mobile
          ? "mission_header_mobile"
          : "mission_header",
      });

      fetchPublicMissions(/*{ vigente: true }*/).then(
        () => (in_request_mission.value = true)
      );

      fetchCompaniesList().then(() => (in_request_active.value = true));
      fetchCompaniesRegisteredList().then(
        () => (in_request_register.value = true)
      );
    });

    return {
      // in_requests
      in_request_mission,
      in_request_active,
      in_request_register,

      logo,
      partner,

      slide: ref(1),
      slide_header: ref(1),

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

.page-sticky {
  margin-top: -300px !important;
  opacity: 0.5;
}

.page-sticky:hover {
  opacity: 1;
  transition: 0.5s;
}

@media screen and (max-width: 900px) {
  .dash-grid {
    [class*="col-"] {
      width: 100%;
    }
  }
}
</style>
