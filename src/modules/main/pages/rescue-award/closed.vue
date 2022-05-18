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

  <div class="column q-mt-lg" v-if="!in_request">
    <no-award-closed v-if="all_rewards.length === 0" />
    <all-awards-items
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
import { ref, watch, onMounted } from "vue";
const { useActions, useGetters } = createNamespacedHelpers("rescue_award");

export default {
  components: { allAwardsItems, NoAwardClosed, PageTitle },

  setup() {
    const options = ref([
      {
        label: "Sem Filtro",
        value: "",
      },
      {
        label: "Em aberto",
        value: "opened",
      },
      {
        label: "Fechado",
        value: "closed",
      },
      {
        label: "Em processamento",
        value: "processing",
      },
    ]);

    const selected = ref("");

    const { all_rewards, reward_closed, rewards_statuses } = useGetters({
        reward_closed: "getRewardClosed",
        rewards_statuses: "getRewardsStatuses",
        all_rewards: "getAllRewards",
      }),
      { fetchRewardsStatuses } = useActions(["fetchRewardsStatuses"]),
      { fetchAllRewards } = useActions(["fetchAllRewards"]),
      { fetchFilterRewards } = useActions(["fetchFilterRewards"]),
      in_request = ref(true);

    onMounted(() => {
      fetchAllRewards().finally((in_request.value = false));
      fetchRewardsStatuses().finally();
    });

    watch(selected, (currentValue) => {
      if (currentValue.value != "") {
        fetchFilterRewards(currentValue.value).finally(
          (in_request.value = false)
        );
      } else {
        fetchAllRewards().finally((in_request.value = false));
      }
    });

    return {
      reward_closed,
      rewards_statuses,
      in_request,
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