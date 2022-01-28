<template >
  <div class="dash-widget default-shadow default-rounded width-fit-content-flex bg-white">
    <div class="width-fit-content-flex" v-if="skeleton">
      <div class="widget-header row">
        <div class="title-widget text-ds-grey text-uppercase text-weight-medium">{{ title }}</div>
      </div>
      <div class="widget-content q-mt-lg">
        <q-spinner-orbit size="20px" color="grey" />
      </div>
      <div class="widget-footer items-center row justify-between">
        <div class="text-small-info text-grey">
          <q-icon name="expand_less" />
          {{ type ===  'money' ? toMoneyLabel(0):0 }} ( {{ 0 }}% )
        </div>
      </div>
    </div>
    <div class="width-fit-content-flex" v-else>
      <div class="widget-header row">
        <div class="title-widget text-ds-grey text-uppercase text-weight-medium">{{ title }}</div>
      </div>
      <div class="widget-content q-mt-lg">
        <vue3-autocounter v-if="type==='money'"
                          class="text-counter-size"
                          ref='counter'
                          :startAmount='0'
                          :endAmount='value'
                          :prefix='prefix'
                          :duration='1'
                          separator='.'
                          decimalSeparator=','
                          :decimals='2'
                          :autoinit='true'/>
        <vue3-autocounter v-if="type==='number'"
                          class="text-counter-size"
                          ref='counter'
                          :startAmount='0'
                          :prefix='prefix'
                          :endAmount='value'
                          :duration='1'
                          separator='.'
                          :autoinit='true'/>
      </div>
    </div>
  </div>
</template>
<script>
import Vue3autocounter from 'vue3-autocounter';
import {toMoneyLabel} from "@/shared/helpers/numbersManipulation";

export default {
  components: {
    'vue3-autocounter': Vue3autocounter
  },
  props: {
    skeleton: {
      type: Boolean,
      default: false
    },
    type: {
      type: String,
      default: 'number'
    },
    prefix: {
      type: String,
      default: ''
    },
    value: {
      type: Number
    },
    title: {
      required: true,
      type: String
    },
  },

  setup(){
    return{
      toMoneyLabel,
      toPercent(v){
        let value = parseFloat(parseFloat(v).toFixed(2))

        if(value > 100){
          return `+100`
        } else if(value < -100){
          return `-100+ `
        } else {
          return value
        }
      },
    }
  }
}
</script>
<style lang="scss">
.dash-widget{
  padding: 15px;
  .title-widget{
    font-size: .8em;
  }
  .text-counter-size{
    font-size: 20px;
    font-weight: 300;
    color: #2b343f;
  }
}

.mobile{
  .dash-widget{
    padding: 10px;
    .widget-content{
      text-align: center;
    }
    .text-counter-size{
      font-size: 14px;
    }
    .text-small-info{
      font-size: 10px;
      margin: 10px;
    }

    .widget-footer{
      display: flex;
      justify-content: center;
    }

    .widget-header{
      justify-content: center;
    }
  }

}
</style>