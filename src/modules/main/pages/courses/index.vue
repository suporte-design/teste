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
          dense
          no-caps
          align="left"
          v-model="tab"
          narrow-indicator
          @update:model-value="onTabChange"
        >
          <q-tab
            :key="i"
            :ripple="false"
            :name="tab.name"
            :label="tab.label"
            v-for="(tab, i) in coursesTabs()"
          />
        </q-tabs>
        <search-filter
          v-if="tab === 'notEnrolled'"
          :class="{ 'q-mt-lg q-mb-lg full-width': $q.platform.is.mobile }"
        />
      </div>
      <q-expansion-item
        dense
        class="q-mt-sm"
        icon="filter_alt"
        label="Mais filtros"
        v-model="expandFilters"
        v-if="tab === 'notEnrolled'"
      >
        <div class="row q-pa-sm">
          <filter-category class="q-mr-sm" />
          <price-filter class="q-mr-sm" />
        </div>
      </q-expansion-item>
    </div>
    <badges />
    <q-tab-panels class="bg-transparent" v-model="tab" animated>
      <q-tab-panel
        :key="i"
        :name="tab.name"
        class="no-scroll no-padding"
        v-for="(tab, i) in coursesTabs()"
      >
        <component :is="tab.component" />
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
import { coursesTabs } from "./setup";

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
      coursesTabs,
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
