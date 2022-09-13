<template>
  <div class="column no-wrap items-center box">
    <div class="icon-header q-mt-lg default-rounded q-ma-sm">
      <q-btn
        dense
        color="grey-5"
        round
        flat
        :icon="question.trigger_select.icon"
        size="1.7em"
      >
        <q-badge color="blue" class="absolute-bottom-right" transparent>
          +{{ question.amount_points }}
        </q-badge>
      </q-btn>
    </div>
    <div class="text-subtitle2 text-grey-8 q-ma-lg">
      {{ question.trigger_select.description }}
    </div>
    <div
      class="text-grey-7 text-weight-light text-center q-ma-lg"
      v-html="question.trigger_select.helper"
    ></div>
    <q-btn
      v-if="question.trigger_select.tip"
      :ripple="false"
      flat
      round
      icon="error"
      color="dark"
    >
      <q-tooltip class="bg-grey" max-width="300px">
        <span class="text-body1">{{ question.trigger_select.tip }}</span>
      </q-tooltip>
    </q-btn>
    <span class="q-mt-lg"></span>
  </div>
</template>

<script>
export default {
  name: "Box",

  props: {
    question: {
      required: true,
      type: Object,
    },
  },
};
</script>

<style lang="scss" scoped>
.box {
  margin-top: 10px;
  width: 100%;
  max-width: 347px;
  background: white;
  border: 1px solid #e3e3e3;
  .icon-header {
    background: #e4e4e4;
  }
}
</style>
