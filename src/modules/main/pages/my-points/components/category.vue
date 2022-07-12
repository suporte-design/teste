<template>
  <div
    class="
      category
      cursor-pointer
      q-mt-lg q-mb-lg
      default-card-border default-rounded
    "
    :class="{ 'no-pointer': !category.total_points }"
    @click="openPointsExtract"
  >
    <div class="row q-pa-lg justify-between content-center">
      <div class="c-icon">
        <q-icon :name="category.icon" />
      </div>
      <div class="title self-center">
        {{ category.description }}
      </div>
      <div class="row self-center justify-between">
        <points-counter class="self-center" :value="category.total_points" />
        <q-icon class="q-ml-lg self-center" size="2em" name="navigate_next" />
      </div>
    </div>
  </div>
</template>
<script>
import PointsCounter from "./pointsCounter";
import { createNamespacedHelpers } from "vuex-composition-helpers";
const { useActions } = createNamespacedHelpers("my_points");
export default {
  components: { PointsCounter },
  emits: ["clicked"],
  props: {
    category: {
      require: true,
      type: Object,
    },
  },
  setup(props, root) {
    const { fetchPoints } = useActions(["fetchPoints"]);

    function openPointsExtract() {
      if (!props.category.total_points) {
        return;
      }

      fetchPoints({ filter_id: props.category.id });
      root.emit("clicked");
    }
    return {
      openPointsExtract,
    };
  },
};
</script>
<style scoped lang="scss">
.category {
  &.no-pointer {
    opacity: 0.7;
    cursor: not-allowed !important;
  }
  background: white;
  color: #222;
  font-size: 1em;
  font-weight: 500;
  box-shadow: none;
  .text-counter-size {
    font-size: 1em;
    font-weight: 500;
    color: #222;
  }

  .c-icon {
    background: #222;
    color: white;
    font-size: 2em;
    border-radius: 50% !important;
    width: 50px;
    height: 50px;
    display: flex;
    justify-content: center;
    align-items: center;
  }
}

.desktop {
  .category {
    .row {
      flex-wrap: nowrap;
      .title {
        width: 100%;
        margin-left: 20px;
        font-size: 1.5em;
        color: #4e4e4e;
      }
      .text-counter-size {
        font-size: 1.5em;
        color: #4e4e4e;
      }
    }
  }
}
</style>