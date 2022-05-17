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
    <award-itens
      class="q-mb-sm"
      v-for="reward in reward_closed"
      :key="reward.id"
      :reward="reward"
    />
  </div>
</template>
<script>
import PageTitle from "../../components/page-title";
import { createNamespacedHelpers } from "vuex-composition-helpers";
import NoAwardClosed from "./components/no-award-closed";
import { ref } from "vue";
import AwardItens from "./components/award-itens";
const { useActions, useGetters } = createNamespacedHelpers("rescue_award");

export default {
  components: { AwardItens, NoAwardClosed, PageTitle },
  setup() {
    const { all_rewards, reward_closed, rewards_statuses } = useGetters({
        reward_closed: "getRewardClosed",
        rewards_statuses: "getRewardsStatuses",
        all_rewards: "getAllRewards",
      }),
      { fetchRewardsClosed } = useActions(["fetchRewardsClosed"]),
      { fetchRewardsStatuses } = useActions(["fetchRewardsStatuses"]),
      { fetchAllRewards } = useActions(["fetchAllRewards"]),
      in_request = ref(true);

    const filterValue = ref("");
    fetchRewardsClosed().finally(() => (in_request.value = false));
    fetchRewardsStatuses().finally();
    fetchAllRewards().finally();

    const all_rewards2 = [];

    let options = ref(["Sem filtro", "Em aberto", "Processando", "Fechado"]);

    let selected = ref("");

    return {
      reward_closed,
      rewards_statuses,
      in_request,
      filterValue,
      fetchRewardsClosed,
      all_rewards,
      all_rewards2,
      selected,
      options,
    };
  },
};
</script>
<style scoped>
.select-page {
  background-color: white;
  width: 10% !important;
}
@media only screen and (max-width: 720px) {
  .select-page {
    background-color: white;
    width: 100% !important;
  }
}
</style>