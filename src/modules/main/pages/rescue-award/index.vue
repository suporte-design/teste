<template>
  <page-title
    class="q-mb-lg"
    title-class
    :skeleton="false"
    :title="$t('my_points.my_points.title')"
  />
  <widgets-container />
  <rewards-opened-container />
  <rewards />
</template>
<script>
import RewardsOpenedContainer from "./components/RewardsOpenedContainer";
import { createNamespacedHelpers } from "vuex-composition-helpers";
import WidgetsContainer from "./components/widgetsContainer";
import PageTitle from "../../components/page-title";
import Rewards from "./components/rewards";

const { useActions } = createNamespacedHelpers("rescue_award");

export default {
  components: {
    RewardsOpenedContainer,
    Rewards,
    WidgetsContainer,
    PageTitle,
  },

  setup() {
    const { fetchReward } = useActions(["fetchReward"]);
    fetchReward();
  },
};
</script>
