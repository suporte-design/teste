<template>
  <div class="card-header q-mt-sm ">
    <div class="row q-pa-sm justify-center content-center">
      <div class="q-pa-sm point-content">
        <point-icon class="q-ma-sm" />
        <points-counter class="q-ml-lg" />
      </div>
    </div>
  </div>
  <div class="row q-mt-lg" >
    <q-btn class="q-mr-sm width-fit-content-flex" unelevated color="dark" size="0.8em" label="Como resgatar meus pontos" />
    <q-btn class="width-fit-content-flex" unelevated color="dark" size="0.8em" label="Como ganhar mais pontos" />
  </div>
</template>
<script>
import PointsCounter from "./pointsCounter";
import PointIcon from "../../../components/point-icon";
export default {
  components: {PointIcon, PointsCounter}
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