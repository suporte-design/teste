<template>
  <div class="filter-rescue-award">
    <RewardFilterSelector
      v-for="(filter, index) in filters"
      :key="filter"
      :items="filter"
      :index="index"
      :tags="tags"
      @filtered="updateParent"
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
    },
    tags: {
      required: true
    }
  },
  components: {
    RewardFilterSelector
  },
  setup(props, root) {
    function updateParent(item) {
      root.emit('filterList', item)
    }
    
    return {
      updateParent
    }
  }
}
</script>

<style lang="scss" scoped>
.filter-rescue-award {
  width: 90%;
  margin: 1rem auto;
}

@media (min-width: 1200px) {
  .filter-rescue-award {
    width: 40%;
    margin: 1rem auto;
  }
}
</style>
