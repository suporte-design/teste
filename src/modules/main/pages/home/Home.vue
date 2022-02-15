<template>
  <dash-title class="q-mb-lg" />
  <div class="q-mt-lg q-mb-lg row wrap-reverse justify-between">
    <checklists />
  </div>
  <date-range-picker
    name="range_date"
    label=""
    :data_value="initial_date"
    output_format="YYYY-MM-DD"
    @picked="picked"
  />
  <widgets-container class="q-mt-lg default-card-border" />
  <paymentLabel />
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
  <show-up />
  <checklist-banner />
</template>
<script>
import DashTitle from "@/modules/main/pages/home/components/dashTitle";
import WidgetsContainer from "@/modules/main/pages/home/components/widgetsContainer";
import MyStore from "@/modules/main/pages/home/components/myStore";
import Voucher from "@/modules/main/pages/home/components/voucher";
import Invite from "@/modules/main/pages/home/components/invite";
import Products from "@/modules/main/pages/home/components/products";
import Graph from "@/modules/main/pages/home/components/graph";
import ShareNow from "@/modules/main/pages/home/components/shareNow";
import ShowUp from "@/modules/main/pages/home/components/showUp";
import PaymentLabel from "@/modules/main/pages/home/components/paymentLabel";
import moment from "moment";
import { createNamespacedHelpers } from "vuex-composition-helpers";
import DateRangePicker from "@/modules/main/components/dateRangePicker";
import ChecklistBanner from "../../components/checklistBanner";
import Checklists from "../../components/checklists";
const { useActions, useGetters } = createNamespacedHelpers("home");

export default {
  components: {
    Checklists,
    ChecklistBanner,
    DateRangePicker,
    ShowUp,
    ShareNow,
    Graph,
    Invite,
    Products,
    Voucher,
    MyStore,
    WidgetsContainer,
    DashTitle,
    PaymentLabel,
  },
  setup() {
    const initial_date = {
        start: moment().subtract(1, "days"),
        end: moment().endOf("day"),
      },
      { hasSpread } = useGetters({
        hasSpread: "hasSpread",
      }),
      { fetchSpread } = useActions(["fetchSpread"]);

    fetchSpread();

    const { changeDateRange } = useActions(["changeDateRange"]);

    function picked({ value }) {
      changeDateRange(value);
    }

    return {
      initial_date,
      hasSpread,
      picked,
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