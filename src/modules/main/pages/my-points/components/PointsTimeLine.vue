<template>
  <q-timeline v-if="in_request" color="secondary">
    <q-timeline-entry v-for="key in 7" :key="'skeleton-' + key" color="grey-6">
      <div class="row timeline-entry-content justify-between">
        <div>
          <p class="q-timeline-entry-title text-grey-8">
            <q-skeleton class="bg-grey-5" type="text" width="10em" />
          </p>
          <q-skeleton class="bg-grey-5" type="text" width="5em" />
        </div>
        <p class="date">
          <q-skeleton class="bg-grey-5" type="text" width="4em" />
        </p>
      </div>
    </q-timeline-entry>
  </q-timeline>
  <q-timeline v-else color="secondary">
    <q-timeline-entry
      v-for="point in points"
      :key="point.id"
      class="custom-entry"
      :icon="point.e_type === 'reward' ? 'fas fa-gift' : void 1"
      :color="point.e_type === 'reward' ? 'green-5' : 'pink-12'"
    >
      <template v-slot:subtitle>
        <div class="row no-wrap justify-between">
          <span v-if="point.e_type === 'reward'" class="text-green-5">
            {{ $t("my_points.point_reward") }}
          </span>
          <span v-else class="text-grey-8 text-weight-medium">
            {{ point.company_trigger.trigger.description }}
          </span>
          <p class="date text-uppercase">
            {{ formatDate(point.created_at) }}
          </p>
        </div>
      </template>
      <div
        v-if="point.e_type === 'reward'"
        class="row timeline-entry-content no-wrap justify-between"
      >
        <div>
          <p class="text-weight-bold q-mb-sm text-green-5">
            -{{ point.amount }} {{ $t("my_points.points") }}
          </p>
          <p
            class="text-caption q-ma-none text-green-5"
            v-html="
              $t('my_points.you_reward', {
                value: point.amount,
                type_label: point.type_label,
              })
            "
          />
        </div>
      </div>
      <p v-else class="text-weight-bold q-mt-lg text-pink-3">
        +{{ point.amount }} {{ $t("my_points.points") }}
      </p>
    </q-timeline-entry>
  </q-timeline>
</template>
<script>
import { createNamespacedHelpers } from "vuex-composition-helpers";
import moment from "moment";
const { useActions, useGetters } = createNamespacedHelpers("my_points");
export default {
  setup() {
    const { points, in_request } = useGetters({
        points: "getPoints",
        in_request: "isPointerInRequest",
      }),
      { fetchPoints } = useActions(["fetchPoints"]);

    fetchPoints();

    function formatDate(date) {
      return moment(date).format("DD MMM");
    }

    return {
      in_request,
      points,
      formatDate,
    };
  },
};
</script>
<style lang="scss">
.custom-entry {
  .q-timeline__subtitle {
    text-transform: initial;
    font-weight: 400;
    opacity: 1;
    font-size: 1em;
    .date {
      font-size: 0.9em;
      color: #ababab;
      margin: 0;
    }
  }
}
.q-timeline__content {
  margin-top: -15px;
}
.timeline-entry-content {
  .q-timeline-entry-title {
    font-size: 0.9em;
    font-weight: 500;
  }
  .date {
    font-size: 0.9em;
    color: #ababab;
    margin: 0;
  }
  .point-win {
    color: #ff42b4;
  }
}
</style>