<template>
  <div class="text-center">
    <h1>Hello World!</h1>
  </div>

  <div v-for="(prodsByCategories, i) in getProductsByCategories" :key="i">
    <div
      class="text-h4 text-white text-weight-thin bg-grey-8 q-pa-md text-center"
      v-html="prodsByCategories.title"
    />

    <div class="container">
      <CarouselMultiItensComponent
        :isFullHeight="false"
        :data="prodsByCategories.prods"
        :group-size="$q.screen.width < 900 ? 1 : $q.screen.width < 1300 ? 4 : 6"
        :group-grid="
          $q.screen.width < 900
            ? 'col-12'
            : $q.screen.width < 1300
            ? 'col-md-3'
            : 'col-md-2'
        "
        :item-name="'ProductCard'"
      />
    </div>
  </div>
</template>

<script setup>
import CarouselMultiItensComponent from "./components/Carousel.vue";
import { useActions, useGetters } from "vuex-composition-helpers";
import { /*useRouter,*/ useRoute } from "vue-router";
import { onMounted } from "vue";

const route = useRoute();

const { getProductsByCategories } = useGetters({
  getProductsByCategories: "public_landingpage/getProductsByCategories",
});

const { fetchInfluProductsByCategories } = useActions({
  fetchInfluProductsByCategories:
    "public_landingpage/fetchInfluProductsByCategories",
});

onMounted(() => {
  fetchInfluProductsByCategories({
    childSlug: route.params.childSlug,
  });
});
</script>

<style lang="scss" scoped>
.container {
  padding: 20px 200px;

  @media screen and (max-width: 1200px) {
    padding: 20px 100px;
  }

  @media screen and (max-width: 900px) {
    padding: 20px 50px;
  }

  @media screen and (max-width: 700px) {
    padding: 20px 10px;
  }
}
</style>
