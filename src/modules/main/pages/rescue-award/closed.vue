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
      v-else
      v-for="reward in all_rewards"
      :key="reward.id"
      :reward="reward"
    />
    <award-pagination
      v-if="all_rewards.length != 0"
      :total_page="total_page"
      :selected="selected"
    />
  </div>
</template>
<script>
import PageTitle from "../../components/page-title";
import { createNamespacedHelpers } from "vuex-composition-helpers";
import NoAwardClosed from "./components/no-award-closed";
import allAwardsItems from "./components/all-awards-items";
import { ref, reactive, watch } from "vue";
import i18n from "@/i18n/wrappers/i18n";
import AwardPagination from "./components/award-pagination.vue";
const t = i18n.global.t;
const { useActions, useGetters } = createNamespacedHelpers("rescue_award");

export default {
  components: {
    allAwardsItems,
    NoAwardClosed,
    PageTitle,
    AwardPagination,
  },

  setup() {
    const selected = ref("");

    const options = reactive([
      {
        label: t("my_points.awards.select_options.label_no_filter"),
        value: "",
      },
      {
        label: t("my_points.awards.select_options.label_opened"),
        value: t("my_points.awards.select_options.value_opened"),
      },
      {
        label: t("my_points.awards.select_options.label_closed"),
        value: t("my_points.awards.select_options.value_closed"),
      },
      {
        label: t("my_points.awards.select_options.label_processing"),
        value: t("my_points.awards.select_options.value_processing"),
      },
    ]);

    const { all_rewards, total_page } = useGetters({
        all_rewards: "getAllRewards",
        total_page: "getRewardsTotalPages",
      }),
      { fetchAllRewards } = useActions(["fetchAllRewards"]),
      { fetchFilterRewards } = useActions(["fetchFilterRewards"]),
      in_request = ref(true);

    fetchAllRewards().finally((in_request.value = false));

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
      in_request,
      total_page,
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