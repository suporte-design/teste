<template>
  <div class="row">
    <div class="width-fit-content-flex row no-wrap">
      <widget
          class="q-ma-sm"
          :skeleton="in_request"
          type="number"
          :value="total"
          :title="$t('my_points.award.widget_total_title')"
      />
      <widget
          class="q-ma-sm"
          :skeleton="in_request"
          type="money"
          :prefix="$t('my_points.award.conversion_widget',{conversion})"
          :value="1"
          :title="$t('my_points.award.widget_conversion_title')"
      />
      <widget
          class="q-ma-sm"
          :skeleton="in_request"
          type="money"
          prefix="R$ "
          :value="bonus"
          :title="$t('my_points.award.widget_bonus_title')"
      />
    </div>
    <div class="column self-center items-stretch" :class="{'no-wrap full-width': $q.platform.is.mobile}">
      <q-btn class="q-ma-sm default-rounded text-weight-regular"
             unelevated
             color="dark"
             :to="{ name: 'my-points.how-get' }"
             :label="$t('my_points.how_to_earn')" />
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
import { createNamespacedHelpers } from 'vuex-composition-helpers'
const { useGetters } = createNamespacedHelpers('rescue_award')
export default {
  components: {Widget},
  setup(){
    const {in_request, total, conversion, bonus} = useGetters({
      in_request: 'isInRequest',
      total: 'getTotalPointWidget',
      conversion: 'getConversionWidget',
      bonus: 'getBonusWidget',
    })

    return {
      in_request,
      total,
      conversion,
      bonus
    }
  }
}
</script>
<style lang="scss" scoped>

</style>