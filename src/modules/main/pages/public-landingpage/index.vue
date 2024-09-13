<template>
  <div class="text-center">
    <h1>Hello World!</h1>
  </div>

  <div v-for="(prodsByCategories, i) in getProductsByCategories" :key="i">
    <div
      class="text-h4 text-white text-weight-thin bg-grey q-pa-md text-center"
      v-html="prodsByCategories.title"
    />

    <div class="row q-col-gutter-md q-pa-xl">
      <div
        class="col-xs-6 col-sm-4 col-md-3 col-lg-2"
        v-for="(prod, y) in prodsByCategories.prods"
        :key="y"
      >
        <ProductCard :product="prod" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { useActions, useGetters } from "vuex-composition-helpers";
import ProductCard from "./componets/ProductCard.vue";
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

<style lang="scss" scoped></style>
