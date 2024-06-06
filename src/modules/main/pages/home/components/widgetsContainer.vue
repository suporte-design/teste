<template>
  <div class="row q-col-gutter-none justify-between bg-white widget-containers">
    <div
      class="column wc items-center relative-position"
      v-for="(v, n) in widgets"
      :key="`none-${n}`"
    >
      <span class="widget-separator" />
      <widget
        :button_title="v.button_title"
        :skeleton="v.on_request"
        :details="v.details"
        :type="v.type"
        :value="v.value"
        :total_orders="v.total_orders"
        :feeling="v.feeling"
        :series="v.series"
        :title="$t(v.title)"
        :link="v.link"
        :icon="v.icon"
        :sub_label="v.sub_label || null"
        :tooltip_message="v.tooltip_message"
        :button_icon="v.button_icon"
      />
    </div>
  </div>
</template>

<script>
import Widget from "@/modules/main/pages/home/components/widget";
import { onMounted } from "vue";
import { createNamespacedHelpers } from "vuex-composition-helpers";

const { useGetters, useActions } = createNamespacedHelpers("home");

export default {
  components: { Widget },

  setup() {
    const { widgets } = useGetters({
        widgets: "getWidgets",
      }),
      {
        fetchRewardBalance,
        fetchRewardTotalSales,
        fetchRewardPointsReceived,
        fetchRewardPointsExpireSoon,
        fetchRewardPointsRescued,
      } = useActions([
        "fetchRewardBalance",
        "fetchRewardTotalSales",
        "fetchRewardPointsReceived",
        "fetchRewardPointsExpireSoon",
        "fetchRewardPointsRescued",
      ]);

    onMounted(() => {
      fetchRewardBalance();
      fetchRewardTotalSales();
      fetchRewardPointsReceived();
      fetchRewardPointsExpireSoon();
      fetchRewardPointsRescued();
    });

    return {
      widgets,
    };
  },
};
</script>

<style lang="scss" scoped>
.wc:not(:first-child) .widget-separator {
  width: 1px;
  background-color: #ecedee;
  height: 80%;
  display: flex;
  position: absolute;
  top: 10%;
  left: 0;
}
.widget-containers {
  .wc {
    max-width: 300px;
    width: 100%;
  }
}

@media screen and (max-width: 800px) {
  .widget-containers {
    .wc {
      max-width: 300px;
      width: 50%;
    }
  }
}
</style>
