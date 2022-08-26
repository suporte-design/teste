<template>
  <q-select
      class="input-category"
      style="min-width: 200px"
      rounded
      dense
      outlined
      multiple
      option-label="category"
      v-model="model"
      :options="options"
      @update:model-value="setFilterValue"
      label="Categoria" />
</template>

<script>
import {ref, watch, nextTick} from "vue";
import {createNamespacedHelpers} from "vuex-composition-helpers";
const {useGetters, useActions} = createNamespacedHelpers('courses')

export default {
  setup () {
    const {options, filter, badges_cleaned} = useGetters({
          options: 'getCategories',
          filter: 'getFilter',
          badges_cleaned: 'getBadgeChanges',
        }), {setFilterCategoriesAction} = useActions(['setFilterCategoriesAction']),
        model = ref(null)

    watch(badges_cleaned,  () => {
      nextTick( () => {
        if(filter.value.categories && model.value){
          model.value.forEach( (category, index) => {
            if(filter.value.categories.indexOf(category.id) === -1){
              model.value.splice(index, 1);
            }
          })
        } else {
          model.value = null
        }
      })
    })

    function setFilterValue(categories) {
      setFilterCategoriesAction(
          categories.length
              ? categories.map( category => category.id )
              : null
      )
    }

    return {
      model,
      options,
      setFilterValue,
    }
  }
}
</script>
<style lang="scss">
.mobile{
  .input-category{
    width: 100%;
    margin-bottom: 10px;
  }
}
</style>