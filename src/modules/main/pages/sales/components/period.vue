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
    />
  </div>
  <div class="q-mt-md q-mb-md" v-if="periodData">
    <q-badge align="top" color="grey-7" class="q-pa-md">{{
      getLabel(periodData)
    }}</q-badge>
  </div>
</template>

<script>
import { createNamespacedHelpers } from "vuex-composition-helpers";
import { formatPeriod, formatDate } from "@/shared/helpers/numbersManipulation";
import { ref, reactive, watch, onMounted } from "vue";
import { parseDateRange } from "../setup";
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
          fetchOrdersAction({ page: 1 })
        );
      };

    const getLabel = (period) => {
      if (period) {
        const hoje = new Date();
        const ano = hoje
          .getFullYear()
          .toString()
          .slice(-2);
        const mes = `${hoje.getMonth() + 1}`.padStart(2, "0");
        const dia = `${hoje.getDate()}`.padStart(2, "0");
        const dataFormatada = `${ano}-${mes}-${dia}`;

        const equalDates = period.created_at_end == period.created_at_begin;

        return equalDates && period.created_at_end == dataFormatada
          ? t("sales.today")
          : equalDates && period.created_at_end != dataFormatada
          ? `Data: ${formatDate(period.created_at_begin)}`
          : `De ${formatDate(period.created_at_begin)} até ${formatDate(
              period.created_at_end
            )}`;
      }
    };

    watch(model, (newValue) => {
      if (newValue != null) {
        periodData.value = formatPeriod(newValue.value);
        periodChanged(newValue);
      }
    });

    onMounted(() => {
      const searchParams = Cookies.get("route-param-search");
      if (!searchParams) periodData.value = formatPeriod(7);
      else {
        model.value = null;
        const data = parseDateRange(searchParams);
        periodData.value = data.params;
      }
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
.desktop-width {
  width: 300px;
}
.mobile-width {
  width: 100%;
}
.control-period .q-field--standard .q-field__control:before {
  border-bottom: none;
}
</style>
