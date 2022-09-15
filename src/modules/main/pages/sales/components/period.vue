<template>
  <div class="control-period q-mt-lg" :class="{ 'default-shadow': !disabled }">
    <q-select
      :disable="disabled"
      :options="options"
      color="black"
      class="bg-white"
      outlined
      :label="$t('global.period')"
      v-model="model"
      @update:model-value="periodChanged"
    />
  </div>
</template>

<script>
import { createNamespacedHelpers } from "vuex-composition-helpers";
import i18n from "@/i18n/wrappers/i18n";
import { ref, reactive } from "vue";

const { useActions } = createNamespacedHelpers("sales");
const t = i18n.global.t;

export default {
  name: "Period",

  props: {
    disabled: {
      types: Boolean,
      default: false,
    },
  },

  setup() {
    const model = ref({
        label: t("sales.lasted_n_days", { n: 7 }),
        value: 7,
      }),
      options = reactive([
        {
          label: t("sales.today"),
          value: 1,
        },
        ...[7, 15, 30, 60].map((n) => ({
          label: t("sales.lasted_n_days", { n }),
          value: n,
        })),
      ]),
      { setPeriodValue, fetchOrdersAction } = useActions([
        "setPeriodValue",
        "fetchOrdersAction",
      ]),
      periodChanged = (inputValue) => {
        setPeriodValue({ period: inputValue.value }).then(() =>
          fetchOrdersAction()
        );
      };

    return {
      model,
      options,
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
