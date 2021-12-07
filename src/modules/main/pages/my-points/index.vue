<template>
  <page-title-secondary :title="$t('my_points.title')"  />
  <period />
  <card-header />
  <categories />
</template>
<script>
import Period from "./components/period";
import CardHeader from "./components/CardHeader";
import PageTitleSecondary from "../../components/page-title-secundary";
import Categories from "./components/categories";
export default {
  components: {Categories, PageTitleSecondary, CardHeader, Period},
  setup(){

    return{
    }
  }
}
</script>
