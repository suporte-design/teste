<template>
  <div class="width-fit-content-flex default-rounded bg-white">
    <div class="title text-ds-grey q-pa-sm">{{ $t('global.checklists.actions_to_spread') }}</div>
    <div class="q-ma-md lists">
      <checklist v-for="key in 8" :key="key" />
    </div>
  </div>
</template>
<script>
import {ref} from "vue";
import {createNamespacedHelpers} from "vuex-composition-helpers";
import {notifyError, notifySuccess} from "@/shared/helpers/notify";
import Checklist from "./checklist";
const { useActions, useGetters } = createNamespacedHelpers('components')

export default {
  components: {Checklist},
  setup(){

    return {
    }
  }
}
</script>

<style scoped lang="scss">
.desktop{
  .lists{
    box-shadow: inset 0px 0px 5px -2px #06060640;
    padding: 10px;
    margin: 22px;
    border-radius: 4px;
  }
}
.title{
  text-transform: uppercase;
  font-size: 15px;
}
.lists{
  >div{
    margin: 0 auto;
  }
  max-height: 200px;
  overflow-y: auto;
}
</style>