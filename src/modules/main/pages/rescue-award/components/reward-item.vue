<template>
  <div class="reward-more-item default-rounded">
    <p class="title">{{ item.title }}</p>
    <q-img :src="item.image" />
    <p class="price text-subtitle1"><span>Valor:</span><span> {{ toMoneyLabel(option.value) }}</span></p>
    <p class="tax text-subtitle1" v-if="false"><span>Taxa:</span> <span>R$ 30,00</span></p>
    <q-btn @click="$emit('selected', {...item})" color="white" label="Selecione" flat />
  </div>
</template>
<script>
import { toMoneyLabel } from "@/shared/helpers/numbersManipulation";
export default {
  props: {
    item: {
      type: Object,
      required: true
    },
    option: {
      type: Object,
      required: true
    }
  },
  setup () {
    return {
      toMoneyLabel
    }
  }
}
</script>
<style lang="scss" scoped>
.reward-more-item{
  width: 150px;
  overflow: hidden;
  padding: 0;
  background: white;
  margin: 10px;
  text-align: center;
  box-shadow: 0 0 1px 0px #dadada;
  .title{
    font-weight: 500;
    color: #3b3b3b;
    margin-top: 10px;
    margin-bottom: 5px;
  }
  .price{
    margin-top: 5px;
    font-size: .9em;
    color: #3b3b3b;
    margin-bottom: 0;;
  }
  .tax{
    font-size: .8em;
    margin-bottom: 10px;
    color: #707070;
  }
  button{
    width: 100%;
    background: #767676;
    border-radius: 0;
    transition: .5s all linear;
    &:hover{
      background: #3b3b3b;
    }
  }
  .q-img{
    max-width: 120px;
  }
}
</style>
