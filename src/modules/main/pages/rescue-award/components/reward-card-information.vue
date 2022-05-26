<template>
  <div class="q-ma-sm">
    {{ $t("my_points.reward_gift.information.amount", { value: data }) }}
    <span class="text-information"
      ><q-icon name="done" />
      {{ $t("my_points.reward_gift.information.text_1") }}</span
    >
    <span class="text-information"
      ><q-icon name="done" />
      {{ $t("my_points.reward_gift.information.text_2") }}</span
    >
    <span class="text-information"
      ><q-icon name="done" />
      {{ $t("my_points.reward_gift.information.text_3") }}</span
    >
  </div>
</template>

<script>
export default {
  name: "reward-card-information",
  props: {
    data: {
      type: String,
      required: true,
    },
  },
};
</script>

<style lang="scss" scoped>
.text-information {
  display: block;
  font-size: 11pt;
}

@media (max-width: 1280px) {
  .text-information {
    display: block;
    font-size: 9.5pt;
  }
}
</style>
