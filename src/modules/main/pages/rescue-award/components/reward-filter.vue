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
      {{ index === 0 ? 'Fornecedor' : index === 1 ? 'Categoria' : index === 2 ? 'Departamento' : 'Vale com taxa'}}
    </RewardFilterSelector>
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
    margin: 1rem auto 0 3rem;
    padding-bottom: 3rem;
  }
}
</style>
