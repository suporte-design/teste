<template>
  <page-title
      class="q-mb-lg"
      title-class
      :skeleton="false"
      :title="$t('my_points.award_closed.title')"
      />
  <div class="column q-mt-lg" v-if="! in_request">
    <no-award-closed v-if="reward_closed.length === 0" />
    <award-closed-item
        class="q-mb-sm"
         v-for="reward in reward_closed"
         :key="reward.id"
        :reward="reward" />
  </div>
</template>
<script>
import PageTitle from "../../components/page-title";
import { createNamespacedHelpers } from 'vuex-composition-helpers'
import NoAwardClosed from "./components/no-award-closed";
import {ref} from "vue";
import AwardClosedItem from "./components/award-closed-item";
const { useActions, useGetters } = createNamespacedHelpers('rescue_award')
export default {
  components: {AwardClosedItem, NoAwardClosed, PageTitle},
  setup(){

    const {reward_closed} = useGetters({
      reward_closed:'getRewardClosed'
    }), {fetchRewardsClosed} = useActions([
      'fetchRewardsClosed'
    ]), in_request = ref(true)

    fetchRewardsClosed().finally( () => in_request.value = false )

    return {
      reward_closed,
      in_request
    }
  }
}
</script>