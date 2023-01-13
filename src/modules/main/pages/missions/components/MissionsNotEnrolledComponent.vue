<template>
  <div v-if="mission_not_enrolled.length">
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
        v-for="mission in mission_not_enrolled"
      >
        <mission-item-component :tab="tab" :mission="mission" />
      </div>
    </div>
    <pagination-component :max="getNotSubsLast" :current="1" />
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
  name: "MissionsNotEnrolledComponent",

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
    mission_not_enrolled: {
      type: Array,
      default: () => [],
    },
  },

  setup() {
    const { getNotSubsLast } = useGetters(["getNotSubsLast"]);

    return {
      getNotSubsLast,
    };
  },
};
</script>
