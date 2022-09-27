<template>
  <div class="store-p-ct">
    <div class="card-product full-height default-rounded">
      <span
        @click="favoriteClick"
        class="cursor-pointer favorite"
        :class="{ 'bg-white': favoriteInProcess }"
      >
        <q-spinner-hearts v-if="favoriteInProcess" color="dark" size="2em" />
        <q-icon
          v-else
          :name="product.favorite ? 'favorite' : 'favorite_border'"
        />
      </span>
      <div class="cursor-pointer full-height" @click="openProduct">
        <div
          class="card-picture default-rounded overflow-hidden cursor-pointer"
        >
          <q-img
            fit="cover"
            width="100%"
            :src="prodImage"
            @error="onErrorImage"
          />
        </div>
        <p class="p-description">
          {{ product.name }}
        </p>
      </div>
      <div class="text-center p-price q-mb-md q-mt-lg column">
        <span
          class="color-purple"
          v-if="product.price > product.promotion_price && product.promotion_price"
        >
          <span class="prod-line">
            {{ toMoneyLabel(product.price) }}
          </span>
          <br />
          <span class="prod-promotional" v-if="product.promotion_price">
            {{ toMoneyLabel(product.promotion_price) }}
          </span>
        </span>
        <span class="color-purple" v-else>{{
          toMoneyLabel(product.price)
        }}</span>
      </div>
      <q-separator />
      <bar-share
        :title="product.name"
        :link="product.shared_link"
        class="q-ma-sm full-height"
      />
    </div>
  </div>
</template>

<script>
import { createNamespacedHelpers } from "vuex-composition-helpers";
import { toMoneyLabel } from "@/shared/helpers/numbersManipulation";
import BarShare from "@/modules/main/components/barShare";
import { notifyInfo } from "@/shared/helpers/notify";
import { ref } from "vue";

const UseAssents = createNamespacedHelpers("assents");
const { useActions } = createNamespacedHelpers("products");

export default {
  name: "ProductItem",

  components: { BarShare },

  props: {
    product: {
      type: Object,
      required: true,
    },
  },

  setup(props) {
    const prodImage = ref(props.product.path),
      favoriteInProcess = ref(false),
      { ImgNotFound } = UseAssents.useGetters(["ImgNotFound"]);

    let imageSt = 1;

    const { removeProductsFromFavorite, setProductsAsFavorite } = useActions([
      "setProductsAsFavorite",
      "removeProductsFromFavorite",
    ]);

    const favoriteClick = () => {
      favoriteInProcess.value = true;
      let process = null;
      if (!props.product.favorite) {
        process = setProductsAsFavorite({ prod_id: props.product.id }).then(
          () => {
            notifyInfo("products.product_marked_as_favorite");
          }
        );
      } else {
        process = removeProductsFromFavorite({
          prod_id: props.product.id,
        }).then(() => {
          notifyInfo("products.product_removed_from_favorite");
        });
      }
      process.finally(() => {});
    };

    const onErrorImage = () => {
      if (imageSt === 1) {
        prodImage.value = props.product.origin_link;
        imageSt++;
      } else {
        prodImage.value = ImgNotFound;
      }
    };

    const openProduct = () => {
      window.open(props.product.shared_link, "_blank");
    };

    return {
      prodImage,
      favoriteInProcess,
      toMoneyLabel,
      favoriteClick,
      onErrorImage,
      openProduct,
    };
  },
};
</script>

<style lang="scss">
.store-p-ct {
  height: 100%;
  .card-product {
    &:hover {
      .p-description {
        color: #2aa7ff;
      }
    }
    background: #ffffff;
    width: 100%;
    height: 100%;
    position: relative;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    .favorite {
      position: absolute;
      top: 5px;
      right: 15px;
      z-index: 5;
      width: 30px;
      text-align: center;
      height: 30px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: #cccccc7a;
      border-radius: 18px;
    }
    .card-picture {
      position: relative;
      text-align: center;
      img {
        max-height: 220px;
      }
      span {
        padding: 8px 10px;
        position: absolute;
        right: 0;
        top: 4px;
        background: #ffffffa6;
        cursor: pointer;
        border-radius: 50%;
        display: flex;
        justify-content: center;
      }
    }
    .p-description {
      margin: 9px 0 0;
      color: #28283b;
      text-align: center;
      font-weight: 300;
      transition: color 1s;
      flex: 1;
      padding: 5px;
    }
    .p-price {
      font-size: 13pt;
    }
    .prod-promotional {
      color: red;
    }
    .prod-line {
      text-decoration: line-through;
    }
  }
}
.mobile {
  .store-p-ct {
    .card-product {
      box-shadow: 0px 0px 6px -4px;
      .p-description {
        font-size: 12px;
      }
      .p-price {
        font-size: 14pt;
      }
    }
  }
}
</style>
