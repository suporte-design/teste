<template>
  <div class="card-header-wrapper">
    <div class="card-header default-rounded q-mt-sm ">
      <div class="column text-uppercase q-pa-sm justify-center content-center">
        <p class="text-cs-title title-content desktop-only"><span> Total </span> de pontos</p>
        <div @click="openPointsExtract" class="q-pa-sm cursor-pointer point-content relative-position">
          <q-skeleton v-if="in_request"
                      class="absolute-top"
                      width="100%"
                      height="100%"
                      animation="blink"
          />
          <point-icon class="q-ma-sm" />
          <points-counter  v-if="in_request" class="q-ml-lg" :value="0" />
          <points-counter v-else class="q-ml-lg" :value="total" />
        </div>
      </div>
    </div>
    <div class="row  q-mt-lg" >
      <q-btn class="q-mr-sm default-rounded text-weight-regular width-fit-content-flex"
             unelevated
             color="dark"
             size="1em"
             :to="{ name: 'my-points.award' }"
             :label="$t('my_points.how_to_rescue')" />
      <q-btn class="width-fit-content-flex default-rounded text-weight-regular"
             unelevated
             color="dark"
             size="1em"
             :to="{ name: 'my-points.how-get' }"
             :label="$t('my_points.how_to_earn')" />
    </div>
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

.desktop{
  .card-header-wrapper{
    margin-bottom: 50px;
    margin-top: 50px;
    display: flex;
    align-items: stretch;
    justify-content: space-between;
    .card-header{
      margin: 0;
      width: 100%;
      max-width: 300px;
      background: white;
      .text-cs-title{
        span{
          border-bottom: 2px solid #5882e0;
        }
      }
      .column{
        align-content: start;
      }
      .point-content{
        background: transparent;
        padding: 5px;
        .point{
          background: black !important;
          color: whitesmoke !important;
          font-size: 2em;
          padding: 5px 14px;
        }
        .text-counter-size{
          color: black !important;
          font-size: 2em;
        }
      }
    }
    .row{
      margin: 0;
      button{
        font-size: 1em !important;
      }
    }
  }

}
</style>