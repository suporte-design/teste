<template>
  <div v-show="show_points" class="full-height">
    <points @clicked="pointHistoryAction" />
  </div>
  <div v-show="!show_points">
    <page-title-secondary :title="$t('my_points.title')" />
    <card-header @clicked="pointHistoryAction" />
    <q-item :to="{ name: 'my-points.awards.closed' }">
      <q-item-label class="text-blue-11">
        {{ $t("my_points.rescueCredits") }}
      </q-item-label>
    </q-item>
    <categories @clicked="pointHistoryAction" />
  </div>
</template>
<script>
import CardHeader from "./components/CardHeader";
import PageTitleSecondary from "../../components/page-title-secundary";
import Categories from "./components/categories";
import { ref } from "vue";
import Points from "./components/points";

export default {
  components: { Points, Categories, PageTitleSecondary, CardHeader },
  setup() {
    const show_points = ref(false);

    function pointHistoryAction() {
      show_points.value = !show_points.value;
    }

    return {
      pointHistoryAction,
      show_points,
    };
  },
};
</script>
