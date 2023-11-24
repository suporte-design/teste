<template>
  <div class="row q-ma-sm justify-between">
    <page-title
      title="landing_page.page_title"
      class="width-fit-content-flex"
      video_url="https://www.youtube.com/embed/UBRottamhfA"
    />

    <div class="q-mr-md q-ml-md" v-if="getHasCheckout">
      <div class="col-12 col-md-3">
        <q-btn
          dense
          round
          flat
          icon="shopping_cart"
          style="font-size: 15pt; cursor: pointer;"
          @click="openCheckoutFn"
          :class="{
            'q-mt-sm': $q.screen.width < 800,
            'q-mt-md': $q.screen.width > 800,
          }"
        >
          <q-badge
            color="red"
            floating
            transparent
            v-if="getCheckoutData.length"
          >
            {{ getCheckoutData.length }}
          </q-badge>
        </q-btn>
      </div>
    </div>
  </div>

  <div
    class="q-pa-md  q-ml-sm bg-yellow-3 default-rounded text-grey-8"
    v-if="getHasCheckout"
  >
    <p class="text-uppercase text-weight-bolder ">
      Regras para criação do carrinho
    </p>
    <div class="" style="margin-top: -10px;">
      <li v-for="(el, i) in getCheckoutRules" :key="i">
        {{ el.label }}
      </li>
    </div>
  </div>
  <landing-page-editor />
  <q-tabs
    v-model="tab"
    dense
    class="text-red custom-lp-tab"
    active-color="black"
    align="center"
  >
    <q-tab name="products" :label="$t('products.my_products')" />
    <q-tab name="favorites" :label="$t('products.my_favorites')" />
  </q-tabs>
  <q-tab-panels
    :keep-alive="true"
    class="bg-transparent"
    v-model="tab"
    animated
  >
    <q-tab-panel
      :class="{ 'no-padding no-margin': $q.platform.is.mobile }"
      name="products"
    >
      <store-products-container />
    </q-tab-panel>
    <q-tab-panel
      :class="{ 'no-padding no-margin': $q.platform.is.mobile }"
      name="favorites"
    >
      <favorites-products-container
        @no-favorite-products="changeTabToProducts"
      />
    </q-tab-panel>
  </q-tab-panels>
</template>

<script>
import FavoritesProductsContainer from "@/modules/main/pages/products/components/FavoritesProductsContainer";
import StoreProductsContainer from "@/modules/main/pages/products/components/storeProductsContainer";
import LandingPageEditor from "@/modules/main/pages/landing-pages/components/landingPageEditor";
import { createNamespacedHelpers } from "vuex-composition-helpers";
import { useGetters, useActions } from "vuex-composition-helpers";
import pageTitle from "@/modules/main/components/page-title";
import { ref, onMounted, defineComponent } from "vue";

const productsState = createNamespacedHelpers("products");

export default defineComponent({
  components: {
    FavoritesProductsContainer,
    StoreProductsContainer,
    LandingPageEditor,
    pageTitle,
  },

  setup() {
    const tab = ref("favorites"),
      showCart = ref(false);

    const {
      user_id,
      user_slug,
      slug,
      products,
      getLandingPageLink,
    } = useGetters({
      user_id: "auth/userId",
      user_slug: "auth/userSlug",
      slug: "partner/getPartnerSlug",
      products: "products/getFavoritesProducts",
      getLandingPageLink: "products/getLandingPageLink",
    });

    const changeTabToProducts = () => {
        tab.value = "products";
      },
      { fetchVerifyLandingPageLink } = useActions({
        fetchVerifyLandingPageLink: "products/fetchVerifyLandingPageLink",
      });

    const {
      getCheckoutData,
      getCheckoutParams,
      getCheckoutRules,
      getHasCheckout,
    } = productsState.useGetters([
      "getCheckoutData",
      "getCheckoutParams",
      "getCheckoutRules",
      "getHasCheckout",
    ]);

    const {
      openCheckoutSide,
      closeCheckoutSide,
      fetchCheckoutParam,
    } = productsState.useActions([
      "openCheckoutSide",
      "closeCheckoutSide",
      "fetchCheckoutParam",
    ]);

    onMounted(() => {
      fetchVerifyLandingPageLink({ keys: ["partner_landing_page_link"] });
      fetchCheckoutParam({
        keys: ["checkout_rules", "generate_checkout_link"],
      });
    });

    return {
      tab,
      slug,
      user_id,
      products,
      user_slug,
      showCart,
      getHasCheckout,
      getCheckoutRules,
      getCheckoutParams,
      getCheckoutData,
      getLandingPageLink,
      changeTabToProducts,
      closeCheckoutFn: () => {
        showCart.value = false;
        closeCheckoutSide();
      },
      openCheckoutFn: () => {
        showCart.value = true;
        openCheckoutSide();
      },
      removeNullValues: (arr) => arr.filter((el) => el.value != null),
    };
  },
});
</script>

<style lang="scss">
.custom-lp-tab {
  width: 100%;
  display: flex;
  justify-content: center;
  .q-tabs__content {
    background-color: #cfcfcf;
    border-radius: 10px;
    max-width: fit-content;
    .q-tab__indicator {
      display: none;
    }
    .q-tab__label {
      color: #454545;
    }
    .q-tab.q-tab--active {
      background-color: #222222;
      border-radius: 15px;
      .q-tab__label {
        color: #d2d2d2;
      }
    }
  }
}
</style>
