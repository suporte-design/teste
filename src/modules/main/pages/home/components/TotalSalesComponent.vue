<template>
  <DashAreaComponent title="Vendas Totais" :titleBorder="false">
    <div
      class="text-subtitle2 text-red"
      style="font-size:8pt;margin-top: -15px;"
    >
      Total em vendas faturadas
    </div>
    <div class="q-mt-sm">
      <vue3-autocounter
        :duration="1"
        separator="."
        :decimals="2"
        ref="counter"
        :autoinit="true"
        :startAmount="0"
        :endAmount="5000"
        decimalSeparator=","
        class="text-counter-size"
        :prefix="$t('global.moneyTypeLabel') + ' '"
      />
    </div>
    <q-btn
      dense
      color="black"
      label="Ver minhas vendas"
      class="full-width q-mt-md"
    />
  </DashAreaComponent>
</template>

<script>
import Vue3autocounter from "vue3-autocounter";
import DashAreaComponent from "./DashAreaComponent.vue";

export default {
  name: "TotalSalesComponent",

  components: { DashAreaComponent, "vue3-autocounter": Vue3autocounter },
};
</script>

<style scoped>
.text-counter-size {
  font-size: 20px;
  font-weight: 300;
  color: #2b343f;
}
</style>
