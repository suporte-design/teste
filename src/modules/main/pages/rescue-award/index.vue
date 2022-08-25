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
import PageTitle from "../../components/page-title";
import { createNamespacedHelpers } from "vuex-composition-helpers";
import RewardsOpenedContainer from "./components/RewardsOpenedContainer";
const { useActions } = createNamespacedHelpers("rescue_award");
import WidgetsContainer from "./components/widgetsContainer";
import Rewards from "./components/rewards";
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
