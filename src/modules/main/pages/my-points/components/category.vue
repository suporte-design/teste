<template>
  <div class="category q-mt-lg q-mb-lg default-card-border default-rounded default-shadow bg-white">
    <div class="row q-pa-lg justify-between">
      <div class="title">
        Vendas
      </div>
      <div class="row justify-between">
        <points-counter />
        <q-icon class="q-ml-lg self-center" size="2em" name="expand_more" />
      </div>
    </div>
  </div>
</template>
<script>
import PointsCounter from "./pointsCounter";
export default {
  components: {PointsCounter}
}
</script>
<style scoped lang="scss">
.category{
  color: #767676;
  font-size: 1.3em;
  font-weight: 500;
}
</style>