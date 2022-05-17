<template>
  <page-title
    class="q-mb-lg"
    title-class
    :skeleton="false"
    :title="$t('my_points.awards.title')"
  />
  <q-select
    filled
    class="select-page"
    v-model="selected"
    :options="options"
    label="Filtro"
  />
  {{ selected }}
  <div class="column q-mt-lg" v-if="!in_request">
    <no-award-closed v-if="all_rewards.length === 0" />

    <all-awards-items
      class="q-mb-sm"
      style="background-color: "
      v-for="reward in all_rewards"
      :key="reward.id"
      :reward="reward"
    />
  </div>
</template>
<script>
import PageTitle from "../../components/page-title";
import { createNamespacedHelpers } from "vuex-composition-helpers";
import NoAwardClosed from "./components/no-award-closed";
import allAwardsItems from "./components/all-awards-items";
import { ref } from "vue";
const { useActions, useGetters } = createNamespacedHelpers("rescue_award");

export default {
  components: { allAwardsItems, NoAwardClosed, PageTitle },
  setup() {
    let options = ref(["Em aberto", "Processando", "Fechado"]);
    let selected = ref("");

    const { all_rewards, reward_closed, rewards_statuses } = useGetters({
        reward_closed: "getRewardClosed",
        rewards_statuses: "getRewardsStatuses",
        all_rewards: "getAllRewards",
      }),
      { fetchRewardsClosed } = useActions(["fetchRewardsClosed"]),
      { fetchRewardsStatuses } = useActions(["fetchRewardsStatuses"]),
      { fetchAllRewards } = useActions(["fetchAllRewards"]),
      in_request = ref(true);

    fetchRewardsClosed().finally(() => (in_request.value = false));
    fetchRewardsStatuses().finally();
    fetchAllRewards().finally();

    return {
      reward_closed,
      rewards_statuses,
      in_request,
      fetchRewardsClosed,
      all_rewards,
      selected,
      options,
    };
  },
};
</script>
<style scoped>
.select-page {
  background-color: white;
  width: 15% !important;
}
@media only screen and (max-width: 1090px) {
  .select-page {
    width: 100% !important;
  }
}
@media only screen and (max-width: 720px) {
  .select-page {
    width: 100% !important;
  }
}
</style>