<template>
  <div class="category q-mt-lg q-mb-lg default-card-border default-rounded default-shadow">
    <div class="row q-pa-lg justify-between content-center">
      <div class="c-icon">
        <q-icon name="local_atm" />
      </div>
      <div class="title self-center">
        Vendas
      </div>
      <div class="row self-center justify-between">
        <points-counter class="self-center" />
        <q-icon class="q-ml-lg self-center" size="2em" name="navigate_next" />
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
  background: #dcdcdc;
  color: #222;
  font-size: 1em;
  font-weight: 500;
  box-shadow: 1px 1px 1px 0px #b5b0b0;
  .text-counter-size{
    font-size: 1em;
    font-weight: 500;
    color: #222;
  }

  .c-icon{
    background: #222;
    color: white;
    font-size: 2em;
    border-radius: 50%;
    width: 50px;
    height: 50px;
    display: flex;
    justify-content: center;
    align-items: center;
  }
}
</style>