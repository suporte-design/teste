<template>
  <div class="card-header-wrapper">
    <point-card
      class="width-fit-content-flex"
      label-mark="Créditos"
      label="disponíveis"
      img="total.png"
      :value="points.currentPoints || 0"
      @clicked="openPointsExtract"
      :in_request="in_request"
    />
    <point-card
      class="width-fit-content-flex"
      label-mark="Créditos"
      label="a expirar"
      img="expired.png"
      :value="points.pointsTobeExpired || 0"
      :in_request="in_request"
    />
    <point-card
      class="width-fit-content-flex"
      label-mark="Créditos"
      label="em análise"
      img="analyze.png"
      :value="points.pointsToBeReleased || 0"
      :in_request="in_request"
    />
    <point-card
      class="width-fit-content-flex"
      label-mark="Total"
      label="de créditos"
      img="total.png"
      :value="points.pointsToBeReleased + points.currentPoints || 0"
      :in_request="in_request"
    />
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