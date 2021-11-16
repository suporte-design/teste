<template>
  <page-title
      video_url="https://www.youtube.com/embed/jzlxQOyZc88"
      :skeleton="false"
      :tooltip="$t('commission.title')"
      :title="$t('commission.title')" />
  <docs-required/>
  <q-tabs
      style="max-width: 400px"
      no-caps
      class="q-mt-lg q-mb-lg default-rounded"
      v-model="tab"
      dense
      align="justify"
      narrow-indicator
  >
    <q-tab :ripple="false" content-class="text-tab-bold" name="opened" :label="$t('commission.tab_opened')" />
    <q-tab :ripple="false" content-class="text-tab-bold" name="closed" :label="$t('commission.tab_closed')" />
  </q-tabs>
  <q-tab-panels class="bg-transparent" v-model="tab" animated>
    <q-tab-panel class="no-scroll" name="opened">
      <commission-opened-tab />
    </q-tab-panel>
    <q-tab-panel class="no-scroll" name="closed">
      <commission-closed-tab/>
    </q-tab-panel>
  </q-tab-panels>
</template>
<script>
import { ref } from 'vue'
import PageTitle from "@/modules/main/components/page-title";
import CommissionOpenedTab from "@/modules/main/pages/commission/components/commissionOpenedTab";
import CommissionClosedTab from "@/modules/main/pages/commission/components/commissionClosedTab";
import docsRequired from "@/modules/main/pages/commission/components/docsRequired";
export default {
  components: {docsRequired, CommissionClosedTab, CommissionOpenedTab, PageTitle},
  setup () {
    return {
      tab: ref('opened')
    }
  }
}
</script>
