<template>
  <div v-if="mission_enrolled.length">
    <div
      class="row q-pt-lg"
      :class="{
        'justify-start': $q.platform.is.mobile,
        'justify-start': !$q.platform.is.mobile,
      }"
    >
      <div
        :key="`xs-${mission.id}`"
        class="col-12 q-mt-md"
        :class="$q.screen.width <= 1368 ? 'col-md-4' : 'col-md-3'"
        v-for="mission in mission_enrolled"
      >
        <mission-progress-component
          :tab="tab"
          :mission="mission"
          v-if="mission.mission"
        />
      </div>
    </div>
    <pagination-component :max="getSubsLast" :current="1" />
  </div>
  <div v-else class="q-mt-lg">
    <no-content-component />
  </div>
</template>

<script>
import { createNamespacedHelpers } from "vuex-composition-helpers";
import MissionProgressComponent from "./MissionProgressComponent";
import PaginationComponent from "./PaginationComponent";
import noContentComponent from "./noContentComponent";

const { useGetters } = createNamespacedHelpers("missions");

export default {
  name: "MissionsEnrolledComponent",

  components: {
    noContentComponent,
    PaginationComponent,
    MissionProgressComponent,
  },

  props: {
    tab: {
      type: String,
      required: true,
    },
    mission_enrolled: {
      type: Array,
      default: () => [],
    },
  },

  setup() {
    const { getSubsLast } = useGetters(["getSubsLast"]);

    return {
      getSubsLast,
    };
  },
};
</script>
