<template>
  <div v-if="missions_finished.length">
    <div
      class="row q-pt-lg"
      :class="{
        'justify-start': $q.platform.is.mobile,
        'justify-start': !$q.platform.is.mobile,
      }"
    >
      <div
        :key="`xs-${mission.id}`"
        class="col-12"
        v-for="mission in missions_finished"
      >
        <mission-item-component :tab="tab" :mission="mission" />
      </div>
    </div>
    <pagination-component :max="1" :current="1" />
  </div>
  <div v-else class="q-mt-lg">
    <no-content-component />
  </div>
</template>

<script>
import { createNamespacedHelpers } from "vuex-composition-helpers";
import MissionItemComponent from "./MissionItemComponent";
import PaginationComponent from "./PaginationComponent";
import noContentComponent from "./noContentComponent";

const { useGetters } = createNamespacedHelpers("missions");

export default {
  name: "MissionsFinishedComponent",

  components: {
    noContentComponent,
    PaginationComponent,
    MissionItemComponent,
  },

  props: {
    tab: {
      type: String,
      required: true,
    },
    missions_finished: {
      type: Array,
      required: true,
    },
  },

  setup() {
    const { getSubsLast } = useGetters(["getSubsLast"]);

    return { getSubsLast };
  },
};
</script>
