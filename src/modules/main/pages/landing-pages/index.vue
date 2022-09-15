<template>
  <div class="row justify-between">
    <page-title :title="$t('landing_page.page_title')" :skeleton="in_request" />
    <q-item :to="{ name: 'lp.products', params: params }" target="_blank">
      <q-item-label class="text-blue"> Ver minha landing page </q-item-label>
    </q-item>
  </div>
  <landing-page-editor />
  <products-search
    @updated="onSearchValueUpdated"
    :disabled="in_request"
    placeholder="Pesquise por um produto"
  />
  <card-info
    v-if="products.length === 0 && !in_request"
    :title="$t('store.no_products_title')"
    :subtitle="$t('store.no_products_subtitle')"
  ></card-info>
  <products-skeleton v-if="in_request"></products-skeleton>
  <products v-if="!in_request" :products="products" />
  <div class="q-pa-lg flex flex-center">
    <pagination
      :disabled="in_request"
      :resource="pagination"
      :repository="fetchProductsAction"
    />
  </div>
</template>

<script>
import LandingPageEditor from "@/modules/main/pages/landing-pages/components/landingPageEditor";
import ProductsSkeleton from "@/modules/main/pages/products/components/productsSkeleton";
import Products from "@/modules/main/pages/products/components/products";
import { createNamespacedHelpers } from "vuex-composition-helpers";
import productsSearch from "@/modules/main/components/search-bar";
import pageTitle from "@/modules/main/components/page-title";
import Pagination from "@/modules/main/components/pagination";
import CardInfo from "@/modules/main/components/card-info";

const { useGetters, useActions } = createNamespacedHelpers("store");
const authNamespaced = createNamespacedHelpers("auth");
const partnerNamespaced = createNamespacedHelpers("partner");

export default {
  components: {
    LandingPageEditor,
    CardInfo,
    Pagination,
    ProductsSkeleton,
    Products,
    productsSearch,
    pageTitle,
  },

  setup() {
    const { in_request, products, pagination } = useGetters({
        in_request: "getInRequest",
        products: "getProducts",
        pagination: "getPaginationResource",
      }),
      { user_id, user_slug } = authNamespaced.useGetters({
        user_id: "userSlug",
        user_slug: "userId",
      }),
      { slug } = partnerNamespaced.useGetters({
        slug: "getPartnerSlug",
      });

    const params = {
      slug,
      user_slug,
      user_id,
    };

    const { fetchProductsAction, setFilterValue } = useActions([
      "fetchProductsAction",
      "setFilterValue",
    ]);

    fetchProductsAction();

    const onSearchValueUpdated = (value) => {
      setFilterValue({ filter: value });
      fetchProductsAction();
    };

    return {
      in_request,
      params,
      products,
      pagination,
      fetchProductsAction,
      onSearchValueUpdated,
    };
  },
};
</script>
<style scoped></style>
