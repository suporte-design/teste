<template>
  <div 
    v-if="!in_request" 
    class="public-store"
    :class="{ 'dash-centralized': isDashboardCentralized }"
  >
    <div class="container" v-if="Object.keys(getCompanieDetails).length">
      <Header 
        :companyDetails="getCompanieDetails" 
        :getProductsByCategories="getProducts"
        :ecommCustomization="getInfluEcomCustomization"
        :scrollTo="scrollTo"
        :isDashboardCentralized="isDashboardCentralized"
      />
    </div>

    <InfluHeader
      class="influ-header"
      :ecommData="getInfluData"
      :ecommCustomization="getInfluEcomCustomization"
      :isDashboardCentralized="isDashboardCentralized"
      v-if="Object.keys(getInfluData).length"
    />

    <template v-if="Object.keys(getProducts).length">
      <div>
        <ProductsInCentralized 
          v-if="isDashboardCentralized"
          :productsByCompany="getProducts" 
        />
        <ProductsInDefault 
          v-else
          :products="getProducts" 
        />
      </div>
    </template>
    <template v-else>
      <div
        class="q-pa-xl text-center text-h5 flex flex-center"
        style="height: 490px"
      >
        Não foram encontrados itens favoritos.
      </div>
    </template>

    <Footer
      :influ="getInfluData"
      :company="getCompanieDetails"
      :prodsByCat="getProducts"
      v-if="
        Object.keys(getInfluData).length &&
        Object.keys(getCompanieDetails).length
      "
    />
  </div>
</template>

<script setup>
import {
  setCustomLayoutLP,
  getCustomLayoutLP,
} from "@/shared/helpers/customLayoutHelper";
// import CarouselMultiItensComponent from "./components/Carousel.vue";
import InfluHeader from "./components/InfluHeader.vue";
import { baseURL } from "@/shared/http/api";
import axios from "axios";

import { useActions, useGetters } from "vuex-composition-helpers";
import { useRoute } from "vue-router";
import { onMounted, ref } from "vue";
import Footer from "./components/Footer.vue";
import Header from "./components/Header.vue";
import ProductsInCentralized from "./components/dash-centralized/products.vue";
import ProductsInDefault from "./components/dash-default/products.vue";

const route = useRoute();
const in_request = ref(true);

const { childSlug, parentSlug } = route.params

const {
  getProducts, getInfluData, getCompanieDetails,
  getInfluEcomCustomization, isDashboardCentralized
} = useGetters({
  getProducts: "public_landingpage/getProducts",
  getInfluData: "public_landingpage/getInfluData",
  getCompanieDetails: "public_landingpage/getCompanieDetails",
  getInfluEcomCustomization: "public_landingpage/getInfluEcomCustomization",
  isDashboardCentralized: "public_landingpage/isDashboardCentralized"
});

const {
  fetchInfluProducts, fetchInfluEcomCustomization,
  fetchCompanieDetails, setDashboardCentralized,
  fetchLinksAndVouchers
} = useActions({
  fetchInfluProducts: "public_landingpage/fetchInfluProducts",
  fetchInfluEcomCustomization: "public_landingpage/fetchInfluEcomCustomization",
  fetchCompanieDetails: "public_landingpage/fetchCompanieDetails",
  setDashboardCentralized: "public_landingpage/setDashboardCentralized",
  fetchLinksAndVouchers: "public_landingpage/fetchLinksAndVouchers"
});

const scrollTo = (title) => {
  document.getElementById(title).scrollIntoView({ behavior: "smooth" });
};

const layout = ref(getCustomLayoutLP("_LP"));

const fetchParam = (param) =>
  axios.get(
    `${baseURL}/api/v1/parameters/p/${childSlug}/${param}`
  );


if ( childSlug === "flipnet" ) setDashboardCentralized(true)
else setDashboardCentralized(false)


onMounted(() => {
  const payload = {
    slug: childSlug,
    parentSlug: parentSlug,
  };

  Promise.all([
    fetchParam("custom_layout")
      .then(({ data }) => setCustomLayoutLP(data.value))
      .then(() => (layout.value = getCustomLayoutLP("_LP"))),
    fetchInfluProducts(payload),
    fetchInfluEcomCustomization(payload),
    fetchCompanieDetails({ slug: childSlug }),
    fetchLinksAndVouchers({ parentSlug: parentSlug })
  ]).finally(() => (in_request.value = false));
});
</script>

<style lang="scss" scoped>
@import url('https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap');

.public-store.dash-centralized {
  background-color: #ebebeb;
}

.container {
  padding: 0px;
  font-family: "Montserrat", sans-serif !important;
  box-shadow: rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.06) 0px 1px 2px 0px;
}
</style>
