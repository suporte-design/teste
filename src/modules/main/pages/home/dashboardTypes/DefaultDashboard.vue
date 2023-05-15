<template>
  <div v-if="initialized">
    <dash-title class="q-mb-lg" />

    <div class="" v-if="partner.slug !== 'flipnet'">
      <pending-docs />

      <carouselComponent />

      <widgets-container class="q-mt-lg default-card-border" />

      <div v-if="dashboard_mode === 'commission'">
        <div class="row dash-grid full-height q-mt-lg q-col-gutter-sm">
          <div class="col-8">
            <router-link :to="{ name: 'me.store' }">
              <my-store class="full-height default-card-border" />
            </router-link>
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
            <router-link :to="{ name: 'me.store' }">
              <my-store class="full-height default-card-border" />
            </router-link>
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

      <show-up />
      <checklist-banner />

      <div class="row dash-grid q-col-gutter-sm">
        <div class="col-8">
          <checklists />
        </div>
        <div class="col-4">
          <visitors-box-component />
        </div>
      </div>
    </div>
    <div class="" v-else>
      <h1>Teste</h1>
    </div>
    <pre>  {{ partner.slug }}</pre>
  </div>
</template>

<script>
import ChecklistBanner from "../../../components/checklistBanner";
import Checklists from "../../../components/checklists";

import visitorsBoxComponent from "../components/visitorsBoxComponent";
import LastPointsReleased from "../components/lastPointsReleased";
import carouselComponent from "../components/carouselComponent";
import WidgetsContainer from "../components/widgetsContainer";
import PendingDocs from "../components/pending-docs";
import DashTitle from "../components/dashTitle";

import Products from "../components/products";
import ShareNow from "../components/shareNow";
import MyStore from "../components/myStore";
import Voucher from "../components/voucher";
import Invite from "../components/invite";
import ShowUp from "../components/showUp";
import Graph from "../components/graph";

import { createNamespacedHelpers } from "vuex-composition-helpers";
import { onMounted, ref } from "vue";
import moment from "moment";

const { useActions, useGetters } = createNamespacedHelpers("home");
const partnerNamespace = createNamespacedHelpers("partner");

export default {
  name: "DefaultDashboard",

  components: {
    Checklists,
    ShowUp,
    Graph,
    Invite,
    Products,
    Voucher,
    MyStore,
    ShareNow,
    DashTitle,
    PendingDocs,
    ChecklistBanner,
    WidgetsContainer,
    carouselComponent,
    LastPointsReleased,
    visitorsBoxComponent,
  },

  setup() {
    const initialized = ref(false),
      initial_date = {
        start: moment().subtract(1, "days"),
        end: moment().endOf("day"),
      };

    const { hasSpread, dashboard_mode } = useGetters({
        hasSpread: "hasSpread",
        dashboard_mode: "getDashboardMode",
      }),
      { fetchSpread, fetchRewardLayout } = useActions([
        "fetchSpread",
        "fetchRewardLayout",
      ]);

    const { partner } = partnerNamespace.useGetters({
      partner: "getPartner",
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
};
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
