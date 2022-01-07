<template>
  <div class="q-pa-md q-gutter-sm">
    <q-dialog v-model="seamless"  :position="$q.platform.is.mobile ? 'bottom': 'standard'">
      <div  :style="$q.platform.is.desktop ? 'max-width: 75vw;':  ''" class="column full-width no-wrap no-shadow q-ma-lg">
        <q-btn class="self-end" color="white" icon="close" flat round dense v-close-popup />
        <q-img class="cursor-pointer"
            @click="bannerClick"
            fit="contain"
            :src="$q.platform.is.mobile ? checklist.mobile_banner_url:checklist.desktop_banner_url">
        </q-img>
        <div class="q-mt-md controls" :class="{ 'column q-ma-sm': $q.platform.is.mobile, 'row justify-around': $q.platform.is.desktop }">
          <q-btn
              @click="seenLatterClick"
              unelevated
              rounded
              color="white"
              :class="{'q-mt-sm': $q.platform.is.mobile}"
              text-color="dark"
              :label="$t('global.checklists.seen_latter')"/>
          <q-btn
              @click="notShowAgain"
              unelevated
              rounded
              color="white"
              :class="{'q-mt-sm': $q.platform.is.mobile}"
              text-color="dark"
              :label="$t('global.checklists.no_show_again')"/>
          <q-btn
              @click="setAsDoneClick"
              :class="{'q-mt-sm': $q.platform.is.mobile}"
              unelevated
              rounded
              color="white"
              text-color="dark"
              :label="$t('global.checklists.check')"
          />
          <q-btn v-if="checklist.video_url"
                 @click="openVideo"
                 :class="{'q-mt-sm': $q.platform.is.mobile}"
                 unelevated
                 rounded
                 color="red"
                 text-color="white"
                 :label="$t('global.checklists.seen_video')"
          />
          <q-btn
              @click="nextBannerClick"
              :class="{'q-mt-sm': $q.platform.is.mobile}"
              unelevated
              rounded
              color="dark"
              text-color="white"
              :label="$t('global.checklists.next')"
          />
        </div>
      </div>
    </q-dialog>
  </div>
</template>
<script>
import {ref, onUnmounted} from "vue";
import {createNamespacedHelpers} from "vuex-composition-helpers";
import {notifyError, notifySuccess} from "@/shared/helpers/notify";
const { useActions, useGetters } = createNamespacedHelpers('components')

export default {
  setup(){
    const seamless = ref(false),
        onRequest = ref(false),
        checklist = ref(null),
        { fetchChecklistsAction,
          setShowLatterChecklistAction,
          seenChecklistAction,
          checkUpChecklistAction
        } = useActions([
          'fetchChecklistsAction',
          'checkUpChecklistAction',
          'setShowLatterChecklistAction',
          'seenChecklistAction'
        ]),
        { checklists, show_latter } = useGetters({
          checklists: 'getChecklists', show_latter: 'isShowLatter' })

    function setAsDoneClick(){
      onRequest.value = true
      checkUpChecklistAction(checklist.value)
          .then( () => notifySuccess() )
          .catch( () => notifyError() )
          .finally( () => {
            onRequest.value = false
            setChecklist()
          })
    }

    function bannerClick(){
      if(checklist.value.url){
        window.open(checklist.value.url, checklist.value.url_target)
      }
    }

    function nextBannerClick(){
      setChecklist()
    }
    function notShowAgain(){
      onRequest.value = true
      seenChecklistAction(checklist.value).finally( () => {
        onRequest.value = false
        setChecklist()
      })
    }

    function openVideo(){
      window.open(checklist.value.video_url, '_blank')
    }

    function seenLatterClick(){
      setShowLatterChecklistAction(true).finally( setChecklist )
    }

    onUnmounted( seenLatterClick )

    function setChecklist(){
      let lastViewId = checklist.value ? checklist.value.id:null
      checklist.value = null
      seamless.value = false
      if(checklists.value.length && show_latter.value === false){
        checklists.value.forEach( (ck) => {
          if(
              ck.seen === false &&
              ck.checked === false &&
              checklist.value === null &&
              lastViewId !== ck.id )
          {
            checklist.value = ck;
            seamless.value = true
          }
        })
      }
    }

    fetchChecklistsAction().finally( setChecklist )

    return {
      seenLatterClick,
      openVideo,
      bannerClick,
      setAsDoneClick,
      notShowAgain,
      nextBannerClick,
      seamless,
      onRequest,
      checklist
    }
  }
}
</script>
<style lang="scss">
.desktop{
  .controls button{
    font-size: .9em;
  }
}
</style>