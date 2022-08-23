<template>
  <div class="row q-ma-sm justify-between">
    <page-title
      title="landing_page.page_title"
      class="width-fit-content-flex"
      video_url="https://www.youtube.com/embed/UBRottamhfA"
    />
    <div class="col-12 col-md-2">
      <div v-if="!getLandingPageLink.length > 0">
        <q-item
          class="self-center q-mt-lg"
          target="_blank"
          :to="{ name: 'lp.products', params: { slug, user_slug, user_id } }"
          v-if="products.length > 0"
        >
          <q-item-label class="text-blue-11">
            {{ $t("landing_page.seen_my_landing_page") }}
          </q-item-label>
        </q-item>
      </div>
      <div v-else>
        <a
          :href="getLandingPageLink + user_slug"
          target="_blank"
          rel="noopener noreferrer"
          style="text-decoration: none"
        >
          <q-item class="self-center q-mt-lg" target="_blank">
            <q-item-label class="text-blue-11">
              {{ $t("landing_page.seen_my_landing_page") }}
            </q-item-label>
          </q-item></a
        >
      </div>
    </div>
  </div>
  <landing-page-editor />
  <q-tabs
    v-model="tab"
    dense
    class="text-grey custom-lp-tab q-ma-lg"
    active-color="dark"
    indicator-color="grey-6"
    align="center"
    narrow-indicator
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
import pageTitle from "@/modules/main/components/page-title";
import LandingPageEditor from "@/modules/main/pages/landing-pages/components/landingPageEditor";
import { ref, onMounted } from "vue";
import StoreProductsContainer from "@/modules/main/pages/products/components/storeProductsContainer";
import FavoritesProductsContainer from "@/modules/main/pages/products/components/FavoritesProductsContainer";
import { useGetters, useActions } from "vuex-composition-helpers";
export default {
  components: {
    FavoritesProductsContainer,
    StoreProductsContainer,
    LandingPageEditor,
    pageTitle,
  },
  setup() {
    const tab = ref("favorites"),
      { user_id, user_slug, slug, products, getLandingPageLink } = useGetters({
        user_id: "auth/userId",
        user_slug: "auth/userSlug",
        slug: "partner/getPartnerSlug",
        products: "products/getFavoritesProducts",
        getLandingPageLink: "products/getLandingPageLink",
      }),
      changeTabToProducts = () => {
        tab.value = "products";
      },
      { fetchVerifyLandingPageLink } = useActions({
        fetchVerifyLandingPageLink: "products/fetchVerifyLandingPageLink",
      });

    onMounted(() => {
      fetchVerifyLandingPageLink({ keys: ["partner_landing_page_link"] });
    });

    return {
      getLandingPageLink,
      slug,
      user_slug,
      user_id,
      tab,
      products,
      changeTabToProducts,
    };
  },
};
</script>
<style scoped></style>
<style lang="scss">
/**
  no scoped style
 */
.desktop {
  .custom-lp-tab {
    display: flex;
    justify-content: center;
    .q-tabs__content {
      .q-tab {
        padding: 0 5em;
      }
    }
  }
}

.custom-lp-tab {
  width: 100%;
  .q-tabs__content {
    background-color: #cfcfcf;
    border-radius: 15px;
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
