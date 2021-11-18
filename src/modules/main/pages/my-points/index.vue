<template>
  <page-title :title="$t('my_points.title')"  />
  <period />
</template>
<script>
import PageTitle from "../../components/page-title";
import Period from "./components/period";
export default {
  components: {Period, PageTitle},
  setup(){

    return{
    }
  }
}
</script>
