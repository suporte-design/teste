<template>
  <div class="row items-center">
    <q-input
      style="min-width: 200px"
      rounded
      dense
      outlined
      ref="inputRef"
      class="input-price"
      debounce="1000"
      v-model="value"
      prefix="Valor até: "
      :error-message="errorMessage"
      :error="!!errorMessage"
      @update:model-value="setFilterValue"
      @keyup="() => (shape = false)"
    />
    <q-checkbox
      @update:model-value="onShapeChange"
      class="q-mb-lg q-ml-lg"
      left-label
      v-model="shape"
      color="black"
      dense
      label="Apenas cursos gratuitos"
    />
  </div>
</template>

<script>
import { parse, useCurrencyInput } from "vue-currency-input";
import { useField } from "vee-validate";
import { createNamespacedHelpers } from "vuex-composition-helpers";
import { nextTick, watch, ref } from "vue";
const { useGetters, useActions } = createNamespacedHelpers("courses");

export default {
  setup() {
    const options = { currency: "BRL", locale: "br" };
    const { inputRef } = useCurrencyInput(options);

    const { badges_cleaned, filter } = useGetters({
        badges_cleaned: "getBadgeChanges",
        filter: "getFilter",
      }),
      { setPriceFilerAction } = useActions(["setPriceFilerAction"]);

    const { errorMessage, value } = useField("amount", validateMinValue);

    function setFilterValue(value) {
      let v = parse(value, options);
      if (v > 0) {
        setPriceFilerAction(parse(value, options));
      } else {
        setPriceFilerAction(null);
      }
    }

    watch(badges_cleaned, () => {
      nextTick(() => {
        if (filter.value.value === null) {
          value.value = null;
          if (shape.value === true) {
            shape.value = false;
          }
        }
      });
    });

    const validateMinValue = (value) => {
      if (parse(value, options) < 0) {
        return "Não pode ser menor que zero";
      } else {
        return true;
      }
    };

    function onShapeChange(v) {
      value.value = null;
      if (v) {
        setPriceFilerAction(0);
      } else {
        setPriceFilerAction(null);
      }
    }

    const shape = ref(false);
    return {
      inputRef,
      errorMessage,
      value,
      setFilterValue,
      shape,
      onShapeChange,
    };
  },
};
</script>
<style lang="scss">
.mobile {
  .input-price {
    width: 100%;
  }
}
</style>
