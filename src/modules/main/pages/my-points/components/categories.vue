<template>
  <div v-if="in_request">
    <category-skeleton v-for="key in 5" :key="key" />
  </div>
  <div v-else>
    <category v-for="category in categories"
              :key="category.id"
              :category="category"
              @clicked="$emit('clicked')"
    />
  </div>
</template>
<script>
import Category from "./category";
import {createNamespacedHelpers} from "vuex-composition-helpers";
import {ref} from "vue";
import CategorySkeleton from "./categorySkeleton";
const {useActions, useGetters} = createNamespacedHelpers('my_points')
export default {
  components: {CategorySkeleton, Category},
  emits:['clicked'],
  setup(){
    const in_request = ref(true),
        {categories}        = useGetters({categories: 'getCategories'}),
        {fetchCategory} = useActions(['fetchCategory'])

    fetchCategory().finally( () => in_request.value = false )

    return {
      categories,
      in_request
    }
  }
}
</script>