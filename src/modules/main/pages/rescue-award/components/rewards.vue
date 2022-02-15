<template>
  <div class="bg-white default-rounded default-card-border" v-if="hasPointToRescue || in_request">
    <h6 class="q-pt-lg q-pl-lg text-grey-10 text-weight-light" v-html="$t('my_points.award.description')" />
    <div class="row justify-around q-ma-lg q-pt-lg q-pb-lg" v-if="in_request">
      <reward-skeleton v-for="skeleton in 3 " :key="skeleton" />
    </div>
    <div v-else class="row justify-around q-ma-lg q-pt-lg q-pb-lg">
      <reward v-if="reward.voucher"
              :amount="reward.voucher.value"
              :point="reward.voucher.amount"
              :title="$t('my_points.award.voucher_title')"
              :min_value="reward.voucher.min_rescue_value"
              :receiver="
              toMoneyLabel(reward.voucher.amount) + ' + ' +
              reward.voucher.voucher_conversion + '% = ' +
              toMoneyLabel(reward.voucher.value)"
              :type="reward.voucher.type"
              :descriptions="reward.voucher.text_description" />

      <reward v-if="reward.gift"
              :point="reward.voucher.amount"
              :amount="reward.gift.value"
              :min_value="reward.gift.min_rescue_value"
              :title="$t('my_points.award.gift_card_title')"
              :receiver="toMoneyLabel(reward.gift.value)"
              :type="reward.gift.type"
              :descriptions="reward.gift.text_description" />

      <reward v-if="reward.money"
              :point="reward.voucher.amount"
              :amount="reward.money.value"
              :min_value="reward.money.min_rescue_value"
              :title="$t('my_points.award.money_title')"
              :receiver="toMoneyLabel(reward.money.value)"
              :type="reward.money.type"
              :descriptions="reward.money.text_description" />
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

    const {reward, in_request, hasPointToRescue} = useGetters({
      in_request: 'isInRequest',
      reward: 'getRewardInfo',
      hasPointToRescue: 'hasPointToRescue',
    })

    return {
      reward,
      hasPointToRescue,
      in_request,
      toMoneyLabel
    }
  }
}
</script>