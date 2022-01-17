<template>
  <vue3-autocounter
      class="text-counter-size"
      :class="colorClass"
      ref='counter'
      :startAmount='0'
      :endAmount='value'
      :duration='1'
      separator='.'
      :autoinit='true'/>
</template>
<script>
 import Vue3AutoCounter from "vue3-autocounter";

 export default {
   props: {
     colorClass: {
       default: 'colorClassBlack'
     },
     value: {
       default: 0,
       type: Number
     }
   },
   components: {
     'vue3-autocounter':Vue3AutoCounter
   }
 }
</script>
<style lang="scss">
.colorClassBlack{
  color: #2b343f;
}
.colorClassWhite{
  color: #c6c6c6;
}

.text-counter-size{
  font-size: 20px;
  font-weight: 400;
}
</style>