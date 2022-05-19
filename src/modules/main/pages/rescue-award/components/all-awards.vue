<template>
  <div class="awards_contents">
    <award-bonification
      class="bonification-ajust"
      v-if="reward.type == 2"
      :reward="reward"
    />
    <award-gift v-if="reward.type == 3" :reward="reward" />
    <award-voucher
      class="voucher-ajust"
      v-if="reward.type == 1"
      :reward="reward"
    />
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

<style lang="scss" scoped>
.awards_contents {
  .bonification-ajust {
    margin-bottom: -5px;
  }
  .voucher-ajust {
    margin-bottom: -35px;
  }
}

@media only screen and (max-width: 1090px) {
  .awards_contents {
    .bonification-ajust {
      margin-bottom: 0px;
    }
    .voucher-ajust {
      margin-bottom: 0px;
    }
  }
}
</style>
