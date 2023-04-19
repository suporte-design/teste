<template>
  <div
    class="q-mt-lg"
    :class="{
      'default-shadow': !disabled,
      'desktop-width': $q.screen.width > 700,
      'mobile-width': $q.screen.width <= 700,
    }"
  >
    <q-select
      outlined
      color="black"
      class="bg-white"
      v-model="model"
      :options="options"
      :disable="disabled"
      :label="$t('global.period')"
      @update:model-value="periodChanged"
    />
  </div>
  <div class="q-mt-md">
    <q-badge align="top" color="grey-7" class="q-pa-md">{{
      getLabel(periodData)
    }}</q-badge>
  </div>
</template>

<script>
import { createNamespacedHelpers } from "vuex-composition-helpers";
import { formatPeriod, formatDate } from "@/shared/helpers/numbersManipulation";
import { ref, reactive, watch, onMounted } from "vue";
import { useI18n } from "vue-i18n";
import Cookies from "js-cookie";

const { useActions } = createNamespacedHelpers("sales");

export default {
  name: "Period",

  props: {
    disabled: {
      types: Boolean,
      default: false,
    },
  },

  setup() {
    const { t } = useI18n();

    const model = ref({
        label: t("sales.lasted_n_days", { n: 7 }),
        value: 7,
      }),
      options = reactive([
        {
          label: t("sales.today"),
          value: 0,
        },
        {
          label: t("sales.yesterday"),
          value: 1,
        },
        ...[7, 15, 30, 60, 90].map((n) => ({
          label: t("sales.lasted_n_days", { n }),
          value: n,
        })),
      ]);

    const periodData = ref(null);

    const { setPeriodValue, fetchOrdersAction } = useActions([
        "setPeriodValue",
        "fetchOrdersAction",
      ]),
      periodChanged = (inputValue) => {
        setPeriodValue({ period: inputValue.value }).then(() =>
          fetchOrdersAction()
        );
      };

    const getLabel = (period) => {
      if (period)
        return period.created_at_end == period.created_at_begin
          ? t("sales.today")
          : `De ${formatDate(period.created_at_begin)} até ${formatDate(
              period.created_at_end
            )}`;
    };

    const parseDateRange = (dateRange) => {
      console.log(typeof dateRange);
      if (dateRange) {
        const [begin, end] = dateRange
          .split("&")
          .map((param) => param.split("=")[1]);

        const diffInMs = new Date(end) - new Date(begin),
          diffInDays = diffInMs / (1000 * 60 * 60 * 24);

        return {
          params: { created_at_begin: begin, created_at_end: end },
          days: Math.floor(diffInDays),
        };
      }
    };

    watch(
      model,
      (newValue) => (periodData.value = formatPeriod(newValue.value))
    );

    onMounted(() => {
      const searchParams = Cookies.get("route-param-search");
      if (searchParams) {
        const data = parseDateRange(searchParams);

        model.value = {
          label: t("sales.lasted_n_days", { n: data.days }),
          value: data.days,
        };

        periodData.value = data.params;
        Cookies.remove("route-param-search");
      } else periodData.value = formatPeriod(model.value.value);
    });

    return {
      model,
      options,
      periodData,
      getLabel,
      periodChanged,
    };
  },
};
</script>

<style scoped lang="scss">
.control-period {
  width: 300px;
}
.mobile {
  .control-period {
    width: 100%;
  }
}
.control-period .q-field--standard .q-field__control:before {
  border-bottom: none;
}
</style>
