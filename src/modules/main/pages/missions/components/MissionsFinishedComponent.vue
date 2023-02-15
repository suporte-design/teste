<template>
  <div v-if="missions_finished.length">
    <div
      class="q-pa-md q-mt-md q-mb-md bg-primary default-rounded text-weight-bolder text-white text-uppercase text-center"
    >
      {{ $t("missions.congrats_finished") }} <q-icon name="mood" size="15pt" />
    </div>
    <div
      class="row"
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
import MissionItemComponent from "./item-components/MissionItemComponent";
import { createNamespacedHelpers } from "vuex-composition-helpers";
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
