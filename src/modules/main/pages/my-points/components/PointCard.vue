<template>
  <div class="card-header bg-white default-rounded q-mb-md">
    <div class="column text-uppercase q-pa-md">
      <p class="text-cs-title title-content">
        <span class="label-mark">{{ labelMark }}</span>
        {{ label }}
      </p>
      <div>
        <q-skeleton
          v-if="in_request"
          class="absolute-top"
          width="100%"
          height="100%"
          animation="blink"
        />

        <div class="row">
          <div class="col-sm-4">
            <q-img :src="getImg(img)" class="img" />
          </div>
          <div class="col-sm-8 q-pt-sm">
            <!-- <point-icon /> -->
            <points-counter v-if="in_request" class="q-ml-lg" :value="0" />
            <points-counter v-else class="q-ml-lg" :value="value" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import PointsCounter from "./pointsCounter";
//import PointIcon from "../../../components/point-icon";
export default {
  components: { PointsCounter /*, PointIcon*/ },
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
    img: {
      type: String,
    },
  },
  setup() {
    const getImg = (img) => `/dash-icons/${img}`;
    return {
      getImg,
    };
  },
};
</script>
<style scoped>
.label-mark {
  padding-bottom: 3px;
}
.img {
  margin-left: 10px;
  margin-top: 5px;
  width: 2.5em;
}
</style>
