<template>
  <page-title
    :skeleton="in_request"
    title="sales.title"
    video_url="https://www.youtube.com/embed/KiF4pyDHciQ"
  />
  <div
    class="q-pa-xs default-rounded q-mt-lg bg-yellow"
    v-if="order_cycle.length"
  >
    <ul>
      <li v-for="(status, i) in order_cycle" :key="i">
        <span v-html="status.status" /> {{ status.description }}
      </li>
    </ul>
  </div>
  <div class="bg-yellow default-rounded q-pa-md">
    O filtro por período é baseado na data de criação ou atualização do status
    dos pedidos.
  </div>
  <period :disabled="in_request" />
  <div class="q-pa-md flex flex-center">
    <pagination
      :disabled="in_request"
      :resource="pagination"
      :repository="fetchOrdersAction"
    />
  </div>

  <div class="column" v-if="!in_request">
    <no-sales v-if="sales.length === 0" />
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
import SaleItemSkeleton from "@/modules/main/pages/sales/components/sale-item-skeleton";
import NoSales from "@/modules/main/pages/sales/components/no-sales";
import { createNamespacedHelpers } from "vuex-composition-helpers";
import Pagination from "@/modules/main/components/pagination";
import pageTitle from "@/modules/main/components/page-title";
import saleItem from "./components/sale-item";
import period from "./components/period";
import { parseDateRange } from "./setup";
import { onMounted } from "vue";
import Cookies from "js-cookie";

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
    const { in_request, sales, pagination, order_cycle } = useGetters({
        in_request: "getInRequest",
        sales: "getOrders",
        pagination: "getPaginationResource",
        order_cycle: "getOrderCycle",
      }),
      { fetchOrdersAction, fetchParametersByKeys } = useActions([
        "fetchOrdersAction",
        "fetchParametersByKeys",
      ]);

    onMounted(() => {
      const searchParams = Cookies.get("route-param-search");
      if (searchParams) {
        const data = parseDateRange(searchParams);
        fetchOrdersAction(data.params);
        Cookies.remove("route-param-search");
      } else fetchOrdersAction();
      fetchParametersByKeys({ keys: ["show_order_cycle"] });
    });

    return {
      sales,
      pagination,
      in_request,
      order_cycle,
      fetchOrdersAction,
    };
  },
};
</script>
