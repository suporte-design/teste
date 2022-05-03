<template>
  <div class="q-pa-md q-gutter-sm">
    <q-btn class="q-ma-sm default-rounded text-weight-regular"
           @click="bar=true"
           :disable="disabled"
           unelevated
           color="dark"
           :loading="recuse_in_request"
           :label="$t('global.select')" />
    <q-dialog v-model="bar" persistent position="bottom">
     <q-card class="bg-grey-1 overflow-scroll"
              :style="{width: '100vw', maxWidth: '100vw', minHeight: '100vh', position: 'fixed', top: '0', left: '0'}">
        <q-card-section class="q-pt-none">
          <div class="row justify-center q-ma-lg">
            <search-bar
                @updated="onSearchValueUpdated"
                :expanded="true"
                :disabled="false"
                :placeholder="$t('my_points.award.items_search', { type: option.title })"
            />
          </div>
          <reward-card-information :value="option.incentive_string" />
          <div class="filter-button-container row justify-center items-center">
            <div class="row justify-center items-center">
              <button class="reward-filter-button row items-center justify-center" @click="openFilters">
                FILTROS
                <img ref="arrowDown" class="arrow-down-icon" src="../assets/icons/arrow-down.svg" />
                </button>
            </div>
          </div>
          <reward-filter
            v-if="isOpened"
            :filters="[giftCardSuppliers, giftCardCategories, giftCardDepartments]"
          />
          <div class="row items-center justify-between" style="width: 90%; height: 35px; border-radius: 16px; margin: 2rem auto; background-color: #ccc">
            <span class="q-ml-lg" style="font-size: 1rem"><strong>#Valor até {{ option.incentive_string }}</strong></span>
            <span class="q-mr-lg" @click="1+1"><img src="../assets/icons/cancel-icon.svg" /></span>
          </div>
          <q-scroll-area
            :thumb-style="{ width: '5px' }"
            :content-style=" { width: '5px' }"
            :content-active-style=" { color: 'black' }"
            style="height: 65vh"
          >
            <div class="gift-cards-container row" v-if="giftCards.data">
              <reward-item
                v-for="item in giftCards.data"
                :item="item"
                :key="`option-${item.id}`"
                :option="option"
                @selected="onItemSelected"
              />
            </div>
          </q-scroll-area>

          <div class="q-pa-lg flex flex-center">
            <pagination
              :resource="resource"
              :repository="onPageValueUpdated"
              :disabled="in_request"
            />
          </div>
        </q-card-section>
      </q-card>
    </q-dialog>
  </div>
</template>

<script>
import { ref, onBeforeMount } from 'vue'
import SearchBar from "../../../components/search-bar";
import RewardItem from "./reward-item";
import RewardFilter from "./reward-filter";
import {createNamespacedHelpers} from "vuex-composition-helpers";
import Pagination from "../../../components/pagination";
import RewardCardInformation from './reward-card-information';
const { useActions, useGetters } = createNamespacedHelpers('rescue_award')

export default {
  components: {Pagination, RewardItem, RewardFilter, SearchBar, RewardCardInformation},
  props: {
    disabled: {
      required: true,
      type: Boolean
    },
    recuse_in_request: {
      required: true,
      type: Boolean
    },
    option: {
      type: Object,
      required: true
    }
  },
  setup (props, root) {
    let giftCards = ref(null)
    let giftCardSuppliers = ref(null)
    let giftCardCategories = ref(null)
    let giftCardDepartments = ref(null)
    let isOpened = ref(false)
    let arrowDown = ref(null)
    const resource = ref({}),
        filter_value = ref(null),
        current_page = ref(1),
        bar = ref(false),
        in_request = ref('false'),
        {fetchRewardOptionItems} = useActions(['fetchRewardOptionItems']),
        {fetchGiftCards, fetchGiftCardSuppliers, fetchGiftCardCategories, fetchGiftCardDepartments} = useActions({
          fetchGiftCards: 'fetchGiftCards',
          fetchGiftCardSuppliers: 'fetchGiftCardSuppliers',
          fetchGiftCardCategories: 'fetchGiftCardCategories',
          fetchGiftCardDepartments: 'fetchGiftCardDepartments'
        }),
        {getGiftCards, getGiftCardSuppliers, getGiftCardCategories, getGiftCardDepartments} = useGetters({
          getGiftCards: 'getGiftCards',
          getGiftCardSuppliers: 'getGiftCardSuppliers',
          getGiftCardCategories: 'getGiftCardCategories',
          getGiftCardDepartments: 'getGiftCardDepartments'
        })
        
    onBeforeMount(async () => {
      await fetchGiftCards(`?preco_ate=30.00`)
      giftCards.value = getGiftCards.value
      await fetchGiftCardSuppliers()
      giftCardSuppliers.value = getGiftCardSuppliers.value
      await fetchGiftCardCategories()
      giftCardCategories.value = getGiftCardCategories.value
      await fetchGiftCardDepartments()
      giftCardDepartments.value = getGiftCardDepartments.value
      
    })

    function fetch(){
      in_request.value = true
      let payload = {
        page: current_page.value,
        option_id: props.option.reward_option_id
      }
      if(filter_value.value){
        payload.search = filter_value.value
      }

      fetchRewardOptionItems(payload).then( (response) => {
        resource.value = response
      }).finally( () => {
        in_request.value = false
      })
    }

    function onSearchValueUpdated(value) {
      filter_value.value = value && value.length ? value:null
      fetch();
    }

    function onPageValueUpdated({page}) {
      current_page.value = page
      fetch();
    }

    function onItemSelected(item){
      bar.value = false
      root.emit('selected', item)
    }

    function openFilters() {
      isOpened.value = !isOpened.value
      if (isOpened.value) {
        arrowDown.value.classList.add('arrow-down-icon-opened')
      } else {
        arrowDown.value.classList.remove('arrow-down-icon-opened')
      }
    }

    fetch()

    return {
      bar,
      resource,
      in_request,
      fetch,
      onPageValueUpdated,
      onItemSelected,
      onSearchValueUpdated,
      getGiftCards,
      giftCards,
      giftCardSuppliers,
      giftCardCategories,
      giftCardDepartments,
      openFilters,
      isOpened,
      arrowDown
    }
  }
}
</script>

<style lang="scss" scoped>
.background-white-area-container {
  width: 100vw;
  min-height: 100vh;
  background-color: #FFFFFF;
  position: fixed;
  top: 0;
  left: 0;
}

.gift-cards-container {
  width: 90%;
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: 0 auto;
  background-color: transparent;
}

.filter-button-container {
  width: 90%;
  height: 35px;
  background-color: #ddd;
  margin: 1rem auto 0;
  div {
    width: 95%;
    height: 30px;
    background-color: #ddd;
  }
}

.reward-filter-button {
  width: 100%;
  background-color: transparent;
  border: none;
  position: relative;
}

.arrow-down-icon {
  position: absolute;
  top: 50%;
  right: 3%;
  transform: translateY(-50%);
}

.arrow-down-icon-opened {
  transform: rotate(180deg);
  top: 10%;
}

.info-filter-container {
  width: 100%;
  display: flex;
}

.info-filter {
  width: 100%;
  padding: 1.4rem 0;
  font-weight: 500;
  text-align: center;
  color: #00000077;
}

@media (min-width: 500px) {
  .gift-cards-container {
    width: 90%;
    margin: 0 auto;
    background-color: transparent;
  }
}
</style>
