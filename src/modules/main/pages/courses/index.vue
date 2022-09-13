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
import CoursesNotEnrolled from "@/modules/main/pages/courses/components/CoursesNotEnrolled";
import CoursesInProgress from "@/modules/main/pages/courses/components/CoursesInProgress";
import CoursesFinished from "@/modules/main/pages/courses/components/CoursesFinished";
import FilterCategory from "@/modules/main/pages/courses/components/FilterCategory";
import SearchFilter from "@/modules/main/pages/courses/components/SearchFilter";
import PriceFilter from "@/modules/main/pages/courses/components/PriceFilter";
import Badges from "@/modules/main/pages/courses/components/badges";
import { createNamespacedHelpers } from "vuex-composition-helpers";
import { useRoute } from "vue-router";
import { ref } from "vue";

const { useActions } = createNamespacedHelpers("courses");

export default {
  components: {
    CoursesFinished,
    CoursesInProgress,
    CoursesNotEnrolled,
    SearchFilter,
    PriceFilter,
    Badges,
    FilterCategory,
  },

  setup() {
    const route = useRoute(),
      { fetchCategoriesAction, resetAllFilterAction } = useActions([
        "fetchCategoriesAction",
        "resetAllFilterAction",
      ]);

    fetchCategoriesAction();

    const tab = ref(route.query.tab || "notEnrolled"),
      expandFilters = ref(false),
      onTabChange = (tab) => {
        expandFilters.value = false;
        resetAllFilterAction(tab);
      };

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
