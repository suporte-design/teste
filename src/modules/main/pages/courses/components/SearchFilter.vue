<template>
  <search-bar
      class="full-width default-card-border"
      style="max-width: 300px"
      :expanded="true"
      :clear-watch="clearWatch"
      @updated="onUpdatedSearchValue"
  />
</template>
<script>
import SearchBar from "@/modules/main/components/search-bar";
import {createNamespacedHelpers} from "vuex-composition-helpers";
import {nextTick, ref, watch,} from "vue";
const {useGetters, useActions} = createNamespacedHelpers('courses')

export default {
  components: {SearchBar},
  setup () {

    const clearWatch = ref(0),
        {badges_cleaned, filter} = useGetters({
          badges_cleaned: 'getBadgeChanges',
          filter: 'getFilter',
        }),
        {setSearchFilerAction} = useActions(['setSearchFilerAction'])

    watch(badges_cleaned,  () => {
      nextTick( () => {
        if(!filter.value.q){
          clearWatch.value++
        }
      })
    })

    function onUpdatedSearchValue(value)
    {
      if(value && value.length){
        setSearchFilerAction(value)
      } else {
        setSearchFilerAction(null)
      }
    }
    return {
      clearWatch,
      onUpdatedSearchValue,
    }
  }
}
</script>