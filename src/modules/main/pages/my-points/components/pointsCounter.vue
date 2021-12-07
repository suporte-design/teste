<template>
  <vue3-autocounter
      class="text-counter-size"
      ref='counter'
      :startAmount='0'
      :endAmount='2700'
      :duration='1'
      separator='.'
      :autoinit='true'/>
</template>
<script>
 import Vue3AutoCounter from "vue3-autocounter";

 export default {
   components: {
     'vue3-autocounter':Vue3AutoCounter
   }
 }
</script>
<style lang="scss">
.text-counter-size{
  font-size: 20px;
  font-weight: 400;
  color: #2b343f;
}
</style>