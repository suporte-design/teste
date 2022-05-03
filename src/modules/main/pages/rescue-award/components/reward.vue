<template>
  <div class="reward default-card-border default-rounded" :class="{disabled: canRescueValue() === false}">
    <div class="title" v-html="title" />
    <div class="icon-content text-center">
      <q-img width="5em" :src="getImgByType()" />
    </div>
    <div class="receiver" v-html="receiver" />
    <div class="descriptions">
      <p v-for="(description, key) in descriptions" :key="key" v-html="'- '+description" />
    </div>
    <p
        class="text-indigo-3 text-center bg-grey-11 default-rounded text-weight-light text-subtitle-small">
      {{ $t('my_points.award.min_rescue_value') }}
      <span>{{toMoneyLabel(min_value)}}</span>
    </p>
    <div class="footer text-center">
      <reward-items v-if="option.hasChildren && title === 'Gift Card'"
                    :option="option"
                    :recuse_in_request="in_request"
                    :disabled="canRescueValue() === false"
                    @selected="select"
      />

      <reward-items2 v-if="option.hasChildren && title !== 'Gift Card'"
                    :option="option"
                    :recuse_in_request="in_request"
                    :disabled="canRescueValue() === false"
                    @selected="select"
      />
      <q-btn v-if="!option.hasChildren" class="q-ma-sm default-rounded text-weight-regular"
             @click="select"
             :disable="canRescueValue() === false"
             unelevated
             color="dark"
             :loading="in_request"
             :label="$t('global.select')" />
    </div>
  </div>
</template>
<script>
import {createNamespacedHelpers} from "vuex-composition-helpers";
import {notifyError, notifySuccess} from "@/shared/helpers/notify";
import {useRouter} from "vue-router";
import RewardItems from "./reward-items";
import RewardItems2 from "./reward-items2";
import { toMoneyLabel } from "@/shared/helpers/numbersManipulation";

const { useGetters, useActions } = createNamespacedHelpers('rescue_award')
export default {
  components: {RewardItems, RewardItems2},
  props: {
    title: {
      type: String,
      required: true
    },
    amount: {
      type: Number,
      required: true
    },
    point: {
      type: Number,
      required: true
    },
    type: {
      type: Number,
      required: true,
    },
    receiver: {
      type: String,
      required: true
    },
    min_value: {
      type: Number,
      required: true
    },
    descriptions: {
      type: Array,
      required: true
    },
    option: {
      type: Object,
      required: true
    }
  },
  setup(props){

    const {in_request} = useGetters({
      in_request: 'tradeInRequest'
    }), { rescueReward } = useActions(['rescueReward'])

    const router = useRouter()

    function getImgByType(){
      return ({
        1: '/icons-cards/voucher.png',
        2: '/icons-cards/money.png',
        3: '/icons-cards/giftcard.png',
      })[props.type]
    }

    function canRescueValue()
    {
      return props.amount >= props.min_value
    }

    function select(item = null){
      if(!canRescueValue()){
        
        let data = { 
          amount: parseFloat(item.preco_de),
          observation: "",
          reward_option_id: props.option.reward_option_id,
          external_id: item.codigo,
          quantity: 1
        }

        if(item){
          data.reward_option_more_id = item.id
        }

        rescueReward(data).then( () => {
          notifySuccess()
          router.push({
            name: "my-points",
          });
        }).catch( () => notifyError() )
      }
    }

    return {
      toMoneyLabel,
      getImgByType,
      select,
      canRescueValue,
      in_request,
    }
  }
}
</script>
<style scoped lang="scss">
.reward{
  &.disabled{
    opacity: .5;
  }
  display: flex;
  background: #f3f3f3;
  flex-direction: column;
  justify-content: space-between;
  align-items: stretch;
  color: #3b3b3b;
  font-size: 1.4em;
  padding: 10px 30px;
  max-width: 400px;
  min-width: 350px;
  margin-top: 1em;
  flex: 1;
  text-align: justify;
  .title, .receiver{
    font-weight: 500;
    margin: 10px;
    font-size: .9em;
    text-align: center;
  }
  .descriptions{
    margin-top: 40px;
    margin-bottom: 40px;
    p{
      font-size: .9em;
      color: black;
    }
  }
}
.mobile{
  .reward{
    min-width: 300px;
  }
}
</style>