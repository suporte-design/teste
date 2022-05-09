<template>
  <div class="card-header default-rounded q-mt-sm">
    <div class="column text-uppercase q-pa-sm justify-center content-center">
      <p class="text-cs-title title-content desktop-only">
        <span class="label-mark">{{ labelMark }}</span>
        {{ label }}
      </p>
      <div
        @click="$emit('clicked')"
        class="q-pa-sm cursor-pointer point-content relative-position"
      >
        <q-skeleton
          v-if="in_request"
          class="absolute-top"
          width="100%"
          height="100%"
          animation="blink"
        />
        <point-icon class="q-ma-sm" />
        <points-counter v-if="in_request" class="q-ml-lg" :value="0" />
        <points-counter v-else class="q-ml-lg" :value="value" />
      </div>
    </div>
  </div>
</template>
<script>
import PointsCounter from "./pointsCounter";
import PointIcon from "../../../components/point-icon";
export default {
  components: { PointIcon, PointsCounter },
  emits: ["clicked"],
  props: {
    value: {
      type: Number,
      required: true,
    },
    label: {
      type: String,
      required: true,
    },
    labelMark: {
      type: String,
      required: true,
    },
    in_request: {
      type: Boolean,
      required: true,
    },
  },
};
</script>
<style scoped>
.label-mark {
  padding-bottom: 2.5px;
}
</style>
