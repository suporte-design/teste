<template>
  <default-dashboard v-if="partner.slug !== 'flipnet'" />
  <new-dashboard v-else />
  <!--
  <flip-partner-dashboard v-else />
  -->
</template>

<script>
import DefaultDashboard from "./dashboardTypes/DefaultDashboard";
// import FlipPartnerDashboard from "./dashboardTypes/FlipPartnerDashboard";
import NewDashboard from "./dashboardTypes/NewDashboard";
import { defineComponent } from "vue";

import { createNamespacedHelpers } from "vuex-composition-helpers";

const partnerNamespace = createNamespacedHelpers("partner");

export default defineComponent({
  name: "Home",

  components: {
    DefaultDashboard,
    NewDashboard,
    // FlipPartnerDashboard,
  },

  setup() {
    const { partner } = partnerNamespace.useGetters({
      partner: "getPartner",
    });

    return {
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
