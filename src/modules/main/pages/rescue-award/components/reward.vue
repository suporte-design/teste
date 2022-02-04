<template>
  <div class="reward">
    <div class="title" v-html="title" />
    <div class="icon-content text-center">
      <q-img width="5em" :src="getImgByType()" />
    </div>
    <div class="receiver" v-html="receiver" />
    <div class="descriptions">
      <p v-for="(description, key) in descriptions" :key="key" v-html="description" />
    </div>
    <div class="footer text-center">
      <q-btn class="q-ma-sm default-rounded text-weight-regular"
             @click="select"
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

const { useGetters, useActions } = createNamespacedHelpers('rescue_award')
export default {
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
    descriptions: {
      type: Array,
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

    function select(){
      rescueReward({
        amount: props.point,
        id_premio: props.type.toString(),
        observation: 'sem observação'
      }).then( () => {
        notifySuccess()
        router.push({
          name: "my-points",
        });
      })
          .error( () => notifyError() )
    }

    return {
      getImgByType,
      select,
      in_request,
    }
  }
}
</script>
<style scoped lang="scss">
.reward{
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: stretch;
  height: 100%;
  align-self: center;
  color: #3b3b3b;
  font-size: 1.4em;
  padding: 10px 30px;
  max-width: 400px;
  text-align: justify;
  .title, .receiver{
    font-weight: 500;
    margin: 10px;
    text-align: center;
  }
  .descriptions{
    margin-top: 40px;
    margin-bottom: 40px;
  }
}
</style>