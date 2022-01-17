<template>
  <div class="card-header q-mt-sm ">
    <div class="row q-pa-sm justify-center content-center">
      <div @click="openPointsExtract" class="q-pa-sm point-content relative-position">
        <q-skeleton v-if="in_request"
            class="absolute-top"
            width="100%"
            height="100%"
            animation="blink"
        />
        <point-icon class="q-ma-sm" />
        <points-counter class="q-ml-lg" :value="total" />
      </div>
    </div>
  </div>
  <div class="row q-mt-lg" >
    <q-btn class="q-mr-sm text-weight-regular width-fit-content-flex"
           unelevated
           color="dark"
           size="0.8em"
           :label="$t('my_points.how_to_rescue')" />
    <q-btn class="width-fit-content-flex text-weight-regular"
           unelevated
           color="dark"
           size="0.8em"
           :label="$t('my_points.how_to_earn')" />
  </div>
</template>
<script>
import PointsCounter from "./pointsCounter";
import PointIcon from "../../../components/point-icon";
import {createNamespacedHelpers} from "vuex-composition-helpers";
import {ref} from "vue";
const {useGetters, useActions} = createNamespacedHelpers('my_points')
export default {
  components: {PointIcon, PointsCounter},
  emits: [ 'clicked' ],
  setup(props, root){
    const in_request = ref(true), {total} = useGetters({
      total: 'getTotalPoints'
    }), { fetchTotalPoints, fetchPoints } = useActions([
      'fetchTotalPoints',
      'fetchPoints',
    ])

    fetchTotalPoints().finally( () => in_request.value = false )

    function openPointsExtract(){
      fetchPoints()
      root.emit('clicked')
    }

    return {
      openPointsExtract,
      total,
      in_request
    }
  }
}
</script>
<style lang="scss">
.point-content{
  background: #222;
  border-radius: 11px;
  padding: 6px;
  zoom: 0.7;
  .text-counter-size{
    color: white;
  }
  .point{
    background: transparent;
    color: white;
    box-shadow: 2px 0px 0px 3px white;
  }
}
</style>