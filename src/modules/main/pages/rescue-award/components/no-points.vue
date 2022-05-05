<template>
  <div
    v-if="in_request === false && hasPointToRescue === false"
    class="default-rounded default-shadow q-pa-md q-mb-lg bg-white"
  >
    <q-btn
      class="q-ma-sm default-rounded text-weight-regular"
      :to="{ name: 'my-points' }"
      unelevated
      icon="arrow_back"
    />
    <div class="column items-center q-pa-lg q-pt-none text-grey-6">
      <div
        class="text-center text-weight-thin q-pb-lg q-pt-lg"
        :class="{
          'text-h4': $q.platform.is.desktop,
          'text-h5': $q.platform.is.mobile,
        }"
      >
        Você ainda não atingiu uma quantidade de créditos que te permite sacar
      </div>
      <div class="text-center text-indigo-11 text-h5 q-pb-lg q-pt-lg">
        Mas não desanime, continue tentando!!
      </div>
    </div>
  </div>
</template>
<script>
import { createNamespacedHelpers } from "vuex-composition-helpers";

const { useGetters } = createNamespacedHelpers("rescue_award");
export default {
  setup() {
    const { hasPointToRescue, in_request } = useGetters({
      hasPointToRescue: "hasPointToRescue",
      in_request: "isInRequest",
    });

    return {
      hasPointToRescue,
      in_request,
    };
  },
};
</script>