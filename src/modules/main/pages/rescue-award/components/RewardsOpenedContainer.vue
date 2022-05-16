<template>
  <div v-if="!in_request && reward_opened.length">
    <p class="q-mt-lg text-blue-grey-7 text-weight-medium text-subtitle1">
      {{ $t("my_points.award.reward_opened_title") }}
    </p>
    <award-opened-item
      v-for="(reward, key) in reward_opened"
      :reward="reward"
      :key="key"
    />
  </div>
</template>
<script>
import { createNamespacedHelpers } from "vuex-composition-helpers";
import AwardOpenedItem from "./award-opened-item";
const { useGetters } = createNamespacedHelpers("rescue_award");
export default {
  components: { AwardOpenedItem },
  setup() {
    const { in_request, reward_opened } = useGetters({
      in_request: "isInRequest",
      reward_opened: "getRewardOpened",
    });

    console.log(reward_opened.value);

    return {
      in_request,
      reward_opened,
    };
  },
};
</script>
<style lang="scss" scoped>
</style>