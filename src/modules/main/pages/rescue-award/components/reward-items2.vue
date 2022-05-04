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
      <q-card class="bg-grey-1 overflow-hidden"
              :style="{width: '900px', maxWidth: $q.platform.is.mobile ? '97%':'80vw'}">
        <q-bar class="bg-dark text-white">
          <q-icon name="whatshot" />
          <div>{{ $t('my_points.award.select_u_option', { type: option.title }) }}</div>
          <q-space />
          <q-btn dense flat icon="close" v-close-popup>
            <q-tooltip>Close</q-tooltip>
          </q-btn>
        </q-bar>
        <q-card-section class="q-pt-none">
          <div class="row justify-center q-ma-lg">
            <search-bar
                @updated="onSearchValueUpdated"
                :expanded="true"
                :disabled="false"
                :placeholder="$t('my_points.award.items_search', { type: option.title })"
            />
          </div>
          <q-scroll-area
              :thumb-style="{ width: '5px' }"
              :content-style=" { width: '5px' }"
              :content-active-style=" { color: 'black' }"
              style="height: 65vh">
            <div class="row q-col-gutter-xs" v-if="resource.data">
              <reward-item v-for="item in resource.data"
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
import { ref } from 'vue'
import SearchBar from "../../../components/search-bar";
import RewardItem from "./reward-item2";
// import {createNamespacedHelpers} from "vuex-composition-helpers";
import Pagination from "../../../components/pagination";
// const { useActions } = createNamespacedHelpers('rescue_award')
export default {
  components: {Pagination, RewardItem, SearchBar},
  props:{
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
    const resource = ref({}),
        filter_value = ref(null),
        current_page = ref(1),
        bar = ref(false),
        in_request = ref('false')
        // {fetchRewardOptionItems} = useActions(['fetchRewardOptionItems'])

    /* function fetch(){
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
    } */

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

    // fetch()

    return {
      bar,
      resource,
      in_request,
      fetch,
      onPageValueUpdated,
      onItemSelected,
      onSearchValueUpdated,
    }
  }
}
</script>