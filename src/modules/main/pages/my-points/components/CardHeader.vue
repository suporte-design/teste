<template>
  <div class="card-header-wrapper">
    <point-card
      class="width-fit-content-flex"
      label-mark="Total"
      label="de créditos"
      :value="points.currentPoints || 0"
      @clicked="openPointsExtract"
      :in_request="in_request"
    />
    <point-card
      class="width-fit-content-flex"
      label-mark="Créditos"
      label="a expirar"
      :value="points.pointsTobeExpired || 0"
      :in_request="in_request"
    />
    <point-card
      class="width-fit-content-flex"
      label-mark="Créditos"
      label="a serem lançados"
      :value="points.pointsToBeReleased || 0"
      :in_request="in_request"
    />
    <div
      class="column self-center items-stretch"
      :class="{ 'no-wrap full-width': $q.platform.is.mobile }"
    >
      <q-btn
        class="q-ma-sm default-rounded text-weight-regular"
        unelevated
        color="dark"
        :to="{ name: 'my-points.award' }"
        :label="$t('my_points.how_to_rescue')"
      />
      <q-btn
        class="q-ma-sm default-rounded text-weight-regular"
        unelevated
        color="dark"
        :to="{ name: 'my-points.how-get' }"
        :label="$t('my_points.how_to_earn')"
      />
    </div>
  </div>
</template>
<script>
import { createNamespacedHelpers } from "vuex-composition-helpers";
import { ref } from "vue";
import PointCard from "./PointCard";
const { useGetters, useActions } = createNamespacedHelpers("my_points");
export default {
  components: { PointCard },
  emits: ["clicked"],
  setup(props, root) {
    const in_request = ref(true),
      { points } = useGetters({
        points: "getTotalPoints",
      }),
      { fetchTotalPoints, fetchPoints } = useActions([
        "fetchTotalPoints",
        "fetchPoints",
      ]);

    fetchTotalPoints().finally(() => (in_request.value = false));

    function openPointsExtract() {
      fetchPoints();
      root.emit("clicked");
    }

    return {
      openPointsExtract,
      points,
      in_request,
    };
  },
};
</script>
<style lang="scss">
.point-content {
  background: #222;
  border-radius: 11px;
  padding: 6px;
  zoom: 0.7;
  .text-counter-size {
    color: white;
  }
  .point {
    background: transparent;
    color: white;
    box-shadow: 2px 0px 0px 3px white;
  }
}

.desktop {
  .card-header-wrapper {
    margin-bottom: 50px;
    margin-top: 50px;
    display: flex;
    align-items: stretch;
    justify-content: space-between;
    .card-header {
      margin-right: 20px;
      width: 100%;
      background: white;
      .text-cs-title {
        span {
          border-bottom: 2px solid #5882e0;
        }
      }
      .column {
        align-content: start;
      }
      .point-content {
        background: transparent;
        padding: 5px;
        .point {
          background: black !important;
          color: whitesmoke !important;
          font-size: 2em;
          padding: 5px 14px;
        }
        .text-counter-size {
          color: black !important;
          font-size: 2em;
        }
      }
    }
    .row {
      margin: 0;
      button {
        font-size: 1em !important;
      }
    }
  }
}
</style>