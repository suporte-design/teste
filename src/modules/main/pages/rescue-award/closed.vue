<template>
  <page-title
    class="q-mb-lg"
    title-class
    :skeleton="false"
    :title="$t('my_points.award_closed.title')"
  />
  <select name="select" v-model="filterValue">
    <option value="">Selecione o filtro</option>
    <option
      v-for="status in rewards_statuses"
      :key="status.id"
      :value="status.type"
    >
      {{ status.description }}
    </option>
  </select>
  {{ filterValue }}
  <div class="column q-mt-lg" v-if="!in_request">
    <no-award-closed v-if="reward_closed.length === 0" />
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
    const { reward_closed, rewards_statuses } = useGetters({
        reward_closed: "getRewardClosed",
        rewards_statuses: "getRewardsStatuses",
      }),
      { fetchRewardsClosed } = useActions(["fetchRewardsClosed"]),
      { fetchRewardsStatuses } = useActions(["fetchRewardsStatuses"]),
      in_request = ref(true);

    const filterValue = ref("");
    fetchRewardsClosed().finally(() => (in_request.value = false));
    fetchRewardsStatuses().finally();

    return {
      reward_closed,
      rewards_statuses,
      in_request,
      filterValue,
      fetchRewardsClosed,
    };
  },
};
</script>