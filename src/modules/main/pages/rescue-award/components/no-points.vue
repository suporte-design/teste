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
        {{ $t("my_points.no_points") }}
      </div>
      <div class="text-center text-indigo-11 text-h5 q-pb-lg q-pt-lg">
        {{ $t("my_points.no_stop") }}
      </div>
    </div>
  </div>
</template>

<script>
import { createNamespacedHelpers } from "vuex-composition-helpers";

const { useGetters } = createNamespacedHelpers("rescue_award");

export default {
  name: "noPoints",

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
