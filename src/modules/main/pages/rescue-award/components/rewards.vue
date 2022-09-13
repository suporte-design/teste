<template>
  <div class="bg-white default-rounded q-ma-sm q-pb-sm">
    <h6
      class="q-pt-lg  q-pl-lg q-mt-md text-grey-10 text-weight-light"
      v-html="$t('my_points.award.description')"
    ></h6>
    <div :class="!hasPointToRescue ? 'q-pb-sm' : ''" v-if="!hasPointToRescue">
      <p
        style="font-size: 13pt"
        class="text-center text-red text-weight-light"
        v-html="$t('my_points.award.cannotRescue')"
      ></p>
      <p
        style="font-size: 11pt; margin-top: -1em"
        class="text-center text-dark text-weight-light"
        v-html="$t('my_points.award.cannotRescueLabel')"
      ></p>
    </div>
    <div class="row justify-around q-ma-lg q-pt-sm q-pb-lg" v-if="in_request">
      <reward-skeleton v-for="skeleton in 3" :key="skeleton" />
    </div>
    <div
      v-else-if="options.length"
      class="row wrap justify-around q-ma-lg q-pt-sm q-pb-lg"
    >
      <reward
        v-for="option in options"
        :key="'reward-' + option.id"
        :option="option"
        :amount="option.value"
        :point="option.total_points"
        :title="option.title"
        :min_value="option.min_rescue_value"
        :receiver="option.incentive_string"
        :type="option.type"
        :descriptions="option.details"
        :doc_pend="option.doc_pend"
      />
    </div>
  </div>
</template>

<script>
import { createNamespacedHelpers } from "vuex-composition-helpers";
import { toMoneyLabel } from "@/shared/helpers/numbersManipulation";
import RewardSkeleton from "./rewardSkeleton";
import Reward from "./reward";

const { useGetters } = createNamespacedHelpers("rescue_award");

export default {
  name: "Rewards",

  components: { RewardSkeleton, Reward },

  setup() {
    const { options, hasPointToRescue } = useGetters({
      hasPointToRescue: "hasPointToRescue",
      options: "getRewardOptions",
    });

    return {
      options,
      toMoneyLabel,
      hasPointToRescue,
    };
  },
};
</script>
