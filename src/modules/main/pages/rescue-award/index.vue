<template>
  <no-points />
  <widgets-container />
  <rewards-opened-container />
  <rewards />
</template>
<script>
import WidgetsContainer from "./components/widgetsContainer";
import Rewards from "./components/rewards";
import { createNamespacedHelpers } from "vuex-composition-helpers";
import NoPoints from "./components/no-points";
import RewardsOpenedContainer from "./components/RewardsOpenedContainer";
const { useActions } = createNamespacedHelpers("rescue_award");
export default {
  components: {
    RewardsOpenedContainer,
    NoPoints,
    Rewards,
    WidgetsContainer,
  },
  setup() {
    const { fetchReward } = useActions(["fetchReward"]);
    fetchReward();
  },
};
</script>