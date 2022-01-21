<template>
  <page-title
      class="q-mb-lg"
      :skeleton="false"
      :tooltip="$t('my_points.title_how_get')"
      :title="$t('my_points.title_how_get')"
      :title-class="{ 'bg-transparent no-box-shadow': true }"/>

  <header-points class="q-mt-lg" />
  <spinner v-if="in_loading" :loading="in_loading" />
  <boxes v-else />
</template>
<script>
import PageTitle from "../../components/page-title";
import HeaderPoints from "./faq-components/headerPoints";
import {createNamespacedHelpers} from "vuex-composition-helpers";
import Boxes from "./faq-components/boxes";
import Spinner from "../../components/spinner";
import {ref} from "vue";
const {useActions} = createNamespacedHelpers('my_points')
export default {
  components: {Spinner, Boxes, HeaderPoints, PageTitle},
  setup(){
    const in_loading = ref(true),
        {fetchFaqQuestions} = useActions(['fetchFaqQuestions'])
    fetchFaqQuestions().finally( () => in_loading.value = false )

    return {
      in_loading
    }
  }
}
</script>