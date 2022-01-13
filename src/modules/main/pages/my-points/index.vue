<template>
  <page-title-secondary :title="$t('my_points.title')"  />
  <card-header />
  <categories />
</template>
<script>
import CardHeader from "./components/CardHeader";
import PageTitleSecondary from "../../components/page-title-secundary";
import Categories from "./components/categories";
export default {
  components: {Categories, PageTitleSecondary, CardHeader},
  setup(){

    return{
    }
  }
}
</script>
