<template>
  <div v-if="initialized">
    <div> 

      <!-- <shareMyStore class="q-mb-lg"/> -->

      <pending-docs />

      <carouselComponent />

      <widgets-container class="q-mt-lg default-card-border" />

      <div v-if="dashboard_mode === 'commission'">
        <div class="row dash-grid full-height q-mt-lg q-col-gutter-sm">
          <div class="col-8">
            <my-store class="full-height default-card-border" />
          </div>
          <div class="col-4">
            <voucher class="full-height default-card-border" />
          </div>
        </div>
        <div class="row dash-grid q-mt-lg q-col-gutter-sm">
          <div class="col-8">
            <products class="full-height default-card-border" />
          </div>
          <div class="col-4">
            <invite class="full-height default-card-border" />
          </div>
        </div>
        <div class="row dash-grid q-mt-lg q-col-gutter-sm">
          <div :class="{ 'col-8': hasSpread, 'col-12': !hasSpread }">
            <graph class="full-height default-card-border" />
          </div>
          <div class="col-4" v-if="hasSpread">
            <share-now class="full-height default-card-border" />
          </div>
        </div>
      </div>

      <div v-else>
        <div class="row dash-grid full-height q-mt-lg q-col-gutter-sm">
          <div class="col-8">
            <my-store class="full-height default-card-border" />
          </div>
          <div class="col-4">
            <voucher class="full-height default-card-border" />
          </div>
        </div>
        <div class="row dash-grid full-height q-mt-lg q-col-gutter-sm">
          <div class="col-8">
            <last-points-released />
          </div>
          <div class="col-4">
            <invite class="full-height default-card-border" />
          </div>
        </div>
      </div>

      <show-up
        v-if="partner.slug != 'insiderstore' && partner.slug != 'maccosmetics'"
      />
      <checklist-banner />

      <div class="row dash-grid q-col-gutter-sm" id="dash-last-row">
        <div class="col-8">
          <checklists />
        </div>
        <div class="col-4 hidden">
          <drive />
        </div>
        <div class="col-4">
          <visitors-box-component />
        </div>
      </div>
    </div>
  </div>
  <firstAcessTutorial />
</template>

<script>
import ChecklistBanner from "../../../components/checklistBanner";
import Checklists from "../../../components/checklists";

// import shareMyStore from "../components/shareMyStore.vue";
import drive from "../components/drive.vue";
import visitorsBoxComponent from "../components/visitorsBoxComponent";
import LastPointsReleased from "../components/lastPointsReleased";
import carouselComponent from "../components/carouselComponent";
import WidgetsContainer from "../components/widgetsContainer";
import PendingDocs from "../components/pending-docs";
import firstAcessTutorial from "../components/firstAcessTutorial";

import Products from "../components/products";
import ShareNow from "../components/shareNow";
import MyStore from "../components/myStore";
import Voucher from "../components/voucher";
import Invite from "../components/invite";
import ShowUp from "../components/showUp";
import Graph from "../components/graph";

import { useActions, useGetters } from "vuex-composition-helpers";
import { defineComponent, onMounted, ref } from "vue";
import moment from "moment";

export default defineComponent({
  name: "DefaultDashboard",

  components: {
    firstAcessTutorial,
    Checklists,
    ShowUp,
    Graph,
    Invite,
    Products,
    Voucher,
    MyStore,
    ShareNow,
    PendingDocs,
    ChecklistBanner,
    WidgetsContainer,
    carouselComponent,
    LastPointsReleased,
    visitorsBoxComponent,
    drive,
    // shareMyStore
  },

  setup() {
    const initialized = ref(false),
      initial_date = {
        start: moment().subtract(1, "days"),
        end: moment().endOf("day"),
      };

    const { hasSpread, dashboard_mode, partner } = useGetters({
        hasSpread: "home/hasSpread",
        dashboard_mode: "home/getDashboardMode",
        partner: "partner/getPartner",
      }),
      { fetchSpread, fetchRewardLayout } = useActions({
        fetchSpread: "home/fetchSpread",
        fetchRewardLayout: "home/fetchRewardLayout",
      });

    onMounted(async () => {
      fetchSpread();
      fetchRewardLayout().finally(() => (initialized.value = true));
    });

    return {
      initialized,
      initial_date,
      dashboard_mode,
      hasSpread,
      partner,
    };
  },
});
</script>

<style lang="scss">
.mobile {
  .dash-grid {
    [class*="col-"] {
      width: 100%;
    }
  }
}
</style>
