<template>
  <div
    v-if="checklists.length"
    class="width-fit-content-flex full-height bg-white"
  >
    <div class="title text-ds-grey q-pa-lg">
      {{ $t("global.checklists.actions_to_spread") }}
    </div>
    <div class="q-ma-md lists">
      <checklist
        v-for="checklist in checklists"
        :checklist="checklist"
        :key="checklist.id"
      />
    </div>
  </div>
</template>

<script>
import { createNamespacedHelpers } from "vuex-composition-helpers";
import Checklist from "./checklist";

const { useGetters } = createNamespacedHelpers("components");

export default {
  name: "Checklists",

  components: { Checklist },

  setup() {
    const { checklists } = useGetters({
      checklists: "getChecklists",
    });

    return {
      checklists,
    };
  },
};
</script>

<style scoped lang="scss">
.desktop {
  .lists {
    padding: 10px;
    margin: 20px;
  }
}
.title {
  text-transform: uppercase;
  font-size: 15px;
}
.lists {
  > div {
    margin: 0 auto;
  }
  max-height: 200px;
  overflow-y: auto;
}
</style>
