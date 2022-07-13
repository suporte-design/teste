<template>
  <page-title
    :skeleton="in_request"
    title="sales.title"
    video_url="https://www.youtube.com/embed/KiF4pyDHciQ"
  />
  <period :disabled="in_request" />
  <div class="q-pa-md flex flex-center">
    <pagination
      :disabled="in_request"
      :resource="pagination"
      :repository="fetchOrdersAction"
    />
  </div>
  <div class="column" v-if="!in_request">
    <no-sales v-if="sales.length === 0"></no-sales>
    <sale-item
      class="q-mb-sm"
      v-for="sale in sales"
      :key="sale.id"
      :sale="sale"
    />
  </div>
  <div v-if="in_request" class="column q-mt-lg">
    <sale-item-skeleton
      class="q-mb-lg"
      v-for="sale in 5"
      :key="`sale-skeleton-${sale}`"
    />
  </div>
  <div class="q-pa-lg flex flex-center">
    <pagination
      :disabled="in_request"
      :resource="pagination"
      :repository="fetchOrdersAction"
    />
  </div>
</template>

<script>
import period from "./components/period";
import saleItem from "./components/sale-item";
import pageTitle from "@/modules/main/components/page-title";
import Pagination from "@/modules/main/components/pagination";
import NoSales from "@/modules/main/pages/sales/components/no-sales";
import SaleItemSkeleton from "@/modules/main/pages/sales/components/sale-item-skeleton";
import { createNamespacedHelpers } from "vuex-composition-helpers";
const { useGetters, useActions } = createNamespacedHelpers("sales");

export default {
  components: {
    NoSales,
    SaleItemSkeleton,
    Pagination,
    period,
    pageTitle,
    saleItem,
  },
  setup() {
    const { in_request, sales, pagination } = useGetters({
        in_request: "getInRequest",
        sales: "getOrders",
        pagination: "getPaginationResource",
      }),
      { fetchOrdersAction } = useActions(["fetchOrdersAction"]);

    fetchOrdersAction();

    return {
      in_request,
      sales,
      pagination,
      fetchOrdersAction,
    };
  },
};
</script>

<style scoped lang="scss"></style>
