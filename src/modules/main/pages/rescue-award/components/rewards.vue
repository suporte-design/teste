<template>
  <div class="bg-white default-rounded default-card-border" v-if="hasPointToRescue || in_request">
    <h6 class="q-pt-lg q-pl-lg text-grey-10 text-weight-light" v-html="$t('my_points.award.description')" />
    <div class="row justify-around q-ma-lg q-pt-lg q-pb-lg" v-if="in_request">
      <reward-skeleton v-for="skeleton in 3 " :key="skeleton" />
    </div>
    <div v-else-if="options.length" class="row wrap justify-around q-ma-lg q-pt-lg q-pb-lg">
      <reward v-for="option in options"
              :key="'reward-'+option.id"
              :option="option"
              :amount="option.value"
              :point="option.total_points"
              :title="option.title"
              :min_value="option.min_rescue_value"
              :receiver="option.incentive_string"
              :type="option.type"
              :descriptions="option.details" />
    </div>
  </div>
</template>
<script>
import Reward from "./reward";
import {createNamespacedHelpers} from "vuex-composition-helpers";
const { useGetters } = createNamespacedHelpers('rescue_award')
import { toMoneyLabel } from "@/shared/helpers/numbersManipulation";
import RewardSkeleton from "./rewardSkeleton";

export default {
  components: {RewardSkeleton, Reward},
  setup(){

    const {options, in_request, hasPointToRescue} = useGetters({
      in_request: 'isInRequest',
      options: 'getRewardOptions',
      hasPointToRescue: 'hasPointToRescue',
    })

    return {
      options,
      hasPointToRescue,
      in_request,
      toMoneyLabel
    }
  }
}
</script>