<template>
  <page-title
      class="q-mb-lg"
      :skeleton="false"
      :tooltip="$t('my_points.award.title')"
      :title="$t('my_points.award.title')"
      :title-class="{ 'bg-transparent no-box-shadow': true }"/>
  <no-points/>
  <widgets-container />
  <rewards-opened-container />
  <rewards />
</template>
<script>
import PageTitle from "../../components/page-title";
import WidgetsContainer from "./components/widgetsContainer";
import Rewards from "./components/rewards";
import { createNamespacedHelpers } from 'vuex-composition-helpers'
import NoPoints from "./components/no-points";
import RewardsOpenedContainer from "./components/RewardsOpenedContainer";
const { useActions } = createNamespacedHelpers('rescue_award')
export default {
  components: {RewardsOpenedContainer, NoPoints, Rewards, WidgetsContainer, PageTitle},
  setup(){

    const {fetchReward} = useActions([
        'fetchReward'
    ])

    fetchReward()
  }
}
</script>