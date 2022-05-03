<template>
  <div style="width: 90%; margin: 1rem auto;">
    <RewardFilterSelector
      v-for="(filter, index) in filters"
      :key="filter"
      :items="filter"
      :index="index"
    >
      {{ index === 0 ? 'Fornecedor' : index === 1 ? 'Categoria' : 'Departamento'}}
    </RewardFilterSelector>
    <div
      class="filter-selector row"
    >
      <div class="col-3 column justify-center items-start q-pl-lg">
        <div class="row items-center justify-center" style="width: 3rem; height: 3rem;">
          <img src="../assets/icons/value-monetary-icon.svg" alt=""/>
        </div>
      </div>
      <div class="col-7 column justify-center items-start text-filter-item">Vale com taxa</div>
      <div class="col-2 column justify-center items-center"><img src="../assets/icons/down-arrow-icon.svg" alt="" /></div>
    </div>
    <div
      class="footer-filter row border-bottom row justify-end items-end"
    >
      <button class="btn-apply-filter q-mb-sm">Aplicar</button>
    </div>
    <!-- <div
      class="items-start"
      ref="supplier"
      
    >
      <div class="filter-selector row" @click="openSelector('supplier')">
        <div class="col-3 column justify-center items-start q-pl-lg"><div style="width: 20px; height: 20px; background-color: blue"></div></div>
        <div class="col-7 column justify-center items-start text-filter-item border-bottom"></div>
        <div class="col-2 column justify-center items-center border-bottom"><img class="" ref="arrow" src="../assets/icons/down-arrow-icon.svg" alt="" /></div>
      </div>
      <div v-if="false" style="width: 100%; height: 80%; overflow-y: scroll">
        <div class="filter-selector row" style="background-color: #eee">
          <div class="col-3 column justify-center items-start border-bottom border-top q-pl-lg"><input type="checkbox" name="" id=""></div>
          <div class="col-7 column justify-center items-start text-filter-item border-bottom border-top">Americanas</div>
          <div class="col-2 column justify-center items-center border-bottom border-top"></div>
        </div>
      </div>
    </div> -->
    <!-- <div
      class="filter-selector row"
    >
      <div class="col-3 column justify-center items-start q-pl-lg"><div style="width: 20px; height: 20px; background-color: blue"></div></div>
      <div class="col-7 column justify-center items-start text-filter-item border-bottom">Categoria</div>
      <div class="col-2 column justify-center items-center border-bottom"><img src="../assets/icons/down-arrow-icon.svg" alt="" /></div>
    </div>
    <div
      class="filter-selector row"
    >
      <div class="col-3 column justify-center items-start q-pl-lg"><div style="width: 20px; height: 20px; background-color: blue"></div></div>
      <div class="col-7 column justify-center items-start text-filter-item border-bottom">Departamento</div>
      <div class="col-2 column justify-center items-center border-bottom"><img src="../assets/icons/down-arrow-icon.svg" alt="" /></div>
    </div>
    -->
  </div>
</template>

<script>
import RewardFilterSelector from './reward-filter-selector'

export default {
  name: 'reward-filter',
  props: {
    filters: {
      type: Array,
      required: true
    }
  },
  components: {
    RewardFilterSelector
  }
}
</script>

<style lang="scss" scoped>

</style>
