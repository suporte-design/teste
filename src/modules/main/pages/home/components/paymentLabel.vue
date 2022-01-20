<template>
  <payment-date :closure="closure" v-if="Object.keys(closure).length" />
</template>

<script>
import { createNamespacedHelpers } from "vuex-composition-helpers";
import PaymentDate from "@/modules/main/pages/home/components/paymentDate";
const { useActions, useGetters } = createNamespacedHelpers("commission");

export default {
  components: {
    PaymentDate,
  },

  setup() {
    const { fetchClosedAction } = useActions(["fetchClosedAction"]);

    const { closure } = useGetters({
      closure: "getClosedClosure",
    });

    fetchClosedAction();
    return {
      closure,
    };
  },
};
</script>
