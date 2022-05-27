<template>
  <div class="q-ma-sm bg-grey-4 q-pa-md border-radius" v-show="show_infos">
    <q-bar class="text-black bg-grey-4 q-mb-md">
      <div
        class="text-bar"
        v-html="$t('my_points.reward_gift.information.amount', { value: data })"
      ></div>
      <q-space />
      <q-btn flat icon="close" @click="show_infos = false" />
    </q-bar>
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
import { ref } from "vue";
export default {
  name: "reward-card-information",
  props: {
    data: {
      type: String,
      required: true,
    },
  },
  setup() {
    const show_infos = ref(true);
    return {
      show_infos,
    };
  },
};
</script>

<style lang="scss" scoped>
.text-information {
  display: block;
  font-size: 11pt;
}
.border-radius {
  border-radius: 10px;
}

@media (max-width: 1280px) {
  .text-information {
    display: block;
    font-size: 9.5pt;
  }
}
</style>
