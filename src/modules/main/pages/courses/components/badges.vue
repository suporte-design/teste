<template>
  <div class="row q-mt-lg" v-if="badges.length">
    <q-badge
      v-for="(badge, key) in badges"
      class="bg-white q-mr-sm default-card-border"
      rounded
      :key="key"
    >
      <div class="row q-pr-sm q-pl-sm items-center justify-between">
        <span class="text-black">{{ badge.label }}</span>
        <q-btn
          @click="remove(badge)"
          flat
          color="red"
          icon="close"
          unelevated
          outline
          dense
          size="1em"
          :ripple="false"
        />
      </div>
    </q-badge>
  </div>
</template>

<script>
import { createNamespacedHelpers } from "vuex-composition-helpers";
import { ref } from "vue";

const { useGetters, useActions } = createNamespacedHelpers("courses");

export default {
  setup() {
    const { badges } = useGetters({
        badges: "inFilterBadges",
      }),
      { clearBadgeAction } = useActions(["clearBadgeAction"]),
      model = ref(null);

    const remove = (badge) => {
      clearBadgeAction(badge);
    };

    return {
      model,
      badges,
      remove,
    };
  },
};
</script>
