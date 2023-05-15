<template>
  <div v-if="partner.slug !== 'flipnet'">
    <default-dashboard />
  </div>
  <div v-else>
    <flip-partner-dashboard />
  </div>
</template>

<script>
import DefaultDashboard from "./dashboardTypes/DefaultDashboard";
import FlipPartnerDashboard from "./dashboardTypes/FlipPartnerDashboard";

import { createNamespacedHelpers } from "vuex-composition-helpers";

const partnerNamespace = createNamespacedHelpers("partner");

export default {
  name: "Home",

  components: {
    DefaultDashboard,
    FlipPartnerDashboard,
  },

  setup() {
    const { partner } = partnerNamespace.useGetters({
      partner: "getPartner",
    });

    return {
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
