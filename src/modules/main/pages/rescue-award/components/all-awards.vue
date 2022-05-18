<template>
  <div>
    <award-voucher v-if="reward.type == 1" :reward="reward" />
    <award-bonification v-if="reward.type == 2" :reward="reward" />
    <award-gift v-if="reward.type == 3" :reward="reward" />
  </div>
</template>
<script>
import awardGift from "./award-gift.vue";
import awardVoucher from "./award-voucher.vue";
import awardBonification from "./award-bonification.vue";

export default {
  components: {
    awardGift,
    awardVoucher,
    awardBonification,
  },
  props: {
    reward: {
      type: Object,
      required: true,
    },
  },
};
</script>
