<template>
  <div class="content-courses">
    <div class=" q-pa-sm bg-white default-card-border default-rounded">
      <div
        class="row"
        :class="{
          'no-wrap justify-between': $q.platform.is.desktop,
          'justify-center': $q.platform.is.mobile,
        }"
      >
        <q-tabs
          no-caps
          narrow-indicator
          v-model="tab"
          align="left"
          dense
          @update:model-value="onTabChange"
        >
          <q-tab :ripple="false" name="notEnrolled" label="Inicio" />
          <q-tab :ripple="false" name="inProgress" label="Meus Cursos" />
          <q-tab :ripple="false" name="finished" label="Cursos Finalizados" />
        </q-tabs>
        <search-filter
          v-if="tab === 'notEnrolled'"
          :class="{ 'q-mt-lg q-mb-lg full-width': $q.platform.is.mobile }"
        />
      </div>
      <q-expansion-item
        v-if="tab === 'notEnrolled'"
        v-model="expandFilters"
        class="q-mt-sm"
        dense
        icon="filter_alt"
        label="Mais filtros"
      >
        <div class="row q-pa-sm">
          <filter-category class="q-mr-sm" />
          <price-filter class="q-mr-sm" />
        </div>
      </q-expansion-item>
    </div>
    <badges />
    <q-tab-panels class="bg-transparent" v-model="tab" animated>
      <q-tab-panel class="no-scroll no-padding" name="notEnrolled">
        <courses-not-enrolled />
      </q-tab-panel>
      <q-tab-panel class="no-scroll no-padding" name="inProgress">
        <courses-in-progress />
      </q-tab-panel>
      <q-tab-panel class="no-scroll no-padding" name="finished">
        <courses-finished />
      </q-tab-panel>
    </q-tab-panels>
  </div>
</template>

<script>
import CoursesNotEnrolled from "./components/CoursesNotEnrolled";
import CoursesInProgress from "./components/CoursesInProgress";
import CoursesFinished from "./components/CoursesFinished";
import FilterCategory from "./components/FilterCategory";
import SearchFilter from "./components/SearchFilter";
import PriceFilter from "./components/PriceFilter";
import Badges from "./components/badges";

import { createNamespacedHelpers } from "vuex-composition-helpers";
import { useRoute } from "vue-router";
import { ref, onMounted } from "vue";

const { useActions } = createNamespacedHelpers("courses");

export default {
  components: {
    Badges,
    PriceFilter,
    SearchFilter,
    FilterCategory,
    CoursesFinished,
    CoursesInProgress,
    CoursesNotEnrolled,
  },

  setup() {
    const route = useRoute(),
      tab = ref(route.query.tab || "notEnrolled"),
      expandFilters = ref(false);

    const { fetchCategoriesAction, resetAllFilterAction } = useActions([
      "fetchCategoriesAction",
      "resetAllFilterAction",
    ]);

    const onTabChange = (tab) => {
      expandFilters.value = false;
      resetAllFilterAction(tab);
    };

    onMounted(() => fetchCategoriesAction());

    return {
      tab,
      expandFilters,
      onTabChange,
    };
  },
};
</script>

<style scoped lang="scss">
.mobile {
  .content-courses {
    margin: 0 -15px;
  }
}
</style>
