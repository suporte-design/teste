<template>
  <div class="control-period" :class="{ 'default-shadow': !disabled }">
    <q-select
        :disable="disabled"
        :options="options"
        color="dark"
        :label="$t('global.period')"
        :model-value="model"
        v-model="model"
        @update:model-value="periodChanged"
    />
  </div>
</template>
<script>
import {ref, reactive} from 'vue'
import { createNamespacedHelpers } from "vuex-composition-helpers";
const { useActions } = createNamespacedHelpers('sales')
import i18n from "@/i18n/wrappers/i18n";
const t = i18n.global.t
export default {

  props: {
    disabled: {
      types: Boolean,
      default: false
    }
  },
  setup(){

    const model = ref( {
      label: t('sales.lasted_n_days', { n: 7 }),
      value: 7,
    })

    const options = reactive([
      {
        label: t('sales.today'),
        value: 1,
      },
        ...([7, 15, 30, 60].map( n => ({
          label: t('sales.lasted_n_days', { n }),
          value: n
        })))
    ])

    const { setPeriodValue, fetchOrdersAction } = useActions([
      'setPeriodValue',
      'fetchOrdersAction'
    ])

    function periodChanged(inputValue){
      setPeriodValue( { period: inputValue.value } )
          .then( () => fetchOrdersAction() )
    }

    return {
      model,
      periodChanged,
      options
    }
  }
}
</script>
<style scoped lang="scss">
.control-period{
  max-width: 300px;
  background-color: white;
  padding: 0 10px;
  border-radius: 10px;
}
.mobile {
  .control-period{
    max-width: unset;
  }
}
</style>
<style>
.control-period .q-field--standard .q-field__control:before{
  border-bottom: none;
}
</style>