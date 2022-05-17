<template>
  <div class="q-mb-lg" style="background-color: white; padding: 20px">
    <!-- Voucher --->
    <div class="row" v-if="reward.type == 1">
      <div class="col-12 col-md-2 image-align q-mb-sm">
        <q-img width="10em" :src="reward.option.image_full_path" />
      </div>
      <div class="col-12 col-md">
        <p>{{ reward.type }}</p>
      </div>
      <div class="col-12 col-md">.col-12 .col-md</div>
    </div>

    <!-- Bonificação -->
    <div class="row" v-if="reward.type == 2">
      <div class="col-12 col-md-2 image-align q-mb-sm">.col-12 .col-md</div>
      <div class="col-12 col-md">
        <p>{{ reward.produto_nome }}</p>
      </div>
      <div class="col-12 col-md">.col-12 .col-md</div>
    </div>

    <!-- Gift Card -->
    <div class="row" v-if="reward.type == 3">
      <award-gift :reward="reward" />
    </div>
  </div>
</template>
<script>
import awardGift from "./award-gift.vue";

export default {
  components: {
    awardGift,
  },
  props: {
    reward: {
      type: Object,
      required: true,
    },
  },

  setup() {},
};
</script>
