<template>
  <div
    class="row q-pt-lg q-col-gutter-xs justify-center"
    :class="{
      'justify-center': !$q.platform.is.mobile,
      'justify-between': $q.platform.is.mobile,
    }"
  >
    <div
      class="prod-display"
      v-for="product in allProducts"
      :key="`xs-${product.id}`"
    >
      <product-item
        :product="product"
        :key="`product-item-${product.id}`"
        v-if="product.price"
      />
    </div>
  </div>
</template>

<script>
import ProductItem from "@/modules/main/pages/products/components/productItem";
import { ref } from "vue";

export default {
  name: "Products",

  components: { ProductItem },

  props: {
    products: {
      type: Array,
      required: true,
    },
  },

  setup(props) {
    const allProducts = ref(props.products.filter((p) => p.price));

    return {
      allProducts,
    };
  },
};
</script>

<style lang="scss">
.prod-display {
  width: 100%;
  max-width: 220px;
  margin: 10px 15px;
}
.mobile {
  .prod-display {
    width: 49%;
    margin: 5px 0;
  }
}
</style>
