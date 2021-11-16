<template>
  <page-title :title="$t('me_store.title')" 
  video_url="https://www.youtube.com/embed/J9PgIancf1w"
  />
  <ecomm-personalization />
  <images-boxes />
</template>
<script>
import { ref } from 'vue'
import PageTitle from "@/modules/main/components/page-title";
import EcommPersonalization from "@/modules/main/pages/me-store/components/ecommPersonalization";
import { createNamespacedHelpers } from 'vuex-composition-helpers'
import ImagesBoxes from "@/modules/main/pages/me-store/components/imagesBoxes";
const {useActions} = createNamespacedHelpers('me_store')
export default {
  components: {ImagesBoxes, EcommPersonalization, PageTitle},
  setup(){
    const toggle = ref(false)

    const { fetchEcomm } = useActions(['fetchEcomm'])

    fetchEcomm()

    return{
      toggle
    }
  }
}
</script>
