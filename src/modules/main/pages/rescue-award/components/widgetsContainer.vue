<template>
  <div class="row">
    <div class="width-fit-content-flex row no-wrap">
      <widget
          class="q-ma-sm"
          :skeleton="false"
          type="number"
          :value="3250"
          title="Total de pontos"
      />
      <widget
          class="q-ma-sm"
          :skeleton="false"
          type="money"
          prefix="10 pontos = R$ "
          :value="1"
          title="Fator de conversão"
      />
      <widget
          class="q-ma-sm"
          :skeleton="false"
          type="money"
          prefix="R$ "
          :value="555"
          title="Bonificação"
      />
    </div>
    <div class="column self-center items-stretch">
      <q-btn class="q-ma-sm default-rounded text-weight-regular"
             unelevated
             color="dark"
             :label="$t('my_points.how_to_rescue')" />
      <q-btn class="q-ma-sm default-rounded text-weight-regular"
             unelevated
             color="dark"
             :to="{ name: 'my-points' }"
             :label="$t('my_points.title')" />
    </div>
  </div>
</template>
<script>
import Widget from "./widget";
export default {
  components: {Widget},
  setup(){

    return {
    }
  }
}
</script>
<style lang="scss" scoped>

</style>