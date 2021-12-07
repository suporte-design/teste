<template>
  <div class="card-header q-mt-sm default-shadow default-rounded">
    <div class="row q-pa-sm justify-between content-center">
      <div class="q-pa-sm">
        <page-title :floating="false" title="Total de pontos" class="q-mb-sm" />
        <points-counter />
      </div>
      <div class="q-pa-sm self-center" >
        <q-btn class="q-mr-sm" unelevated rounded color="black" label="Como resgatar meus pontos" />
        <q-btn unelevated rounded color="black" label="Como ganhar mais pontos" />
      </div>
    </div>
  </div>
</template>
<script>
import PageTitle from "../../../components/page-title";
import PointsCounter from "./pointsCounter";
export default {
  components: {PointsCounter, PageTitle}
}
</script>
<style lang="scss">
.card-header{
  background: white;
}
</style>