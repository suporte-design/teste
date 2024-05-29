<template>
  <div class="row">
    <div
      class="col-12 row q-mb-lg"
      :class="{
        'q-col-gutter-md': !isMobile,
      }"
      v-if="getPublicHeader.length"
    >
      <div class="col-12">
        <q-carousel
          animated
          infinite
          control-color="black"
          v-model="slide_header"
          :arrows="getPublicHeader.length > 1"
          :style="{
            height: isMobile ? '500px' : '420px',
            borderRadius: '10px',
          }"
          :navigation="isMobile ? false : true"
        >
          <template v-slot:navigation-icon="{ active, btnProps, onClick }">
            <q-btn
              v-if="active"
              size="lg"
              icon="adjust"
              color="black"
              flat
              round
              dense
              @click="onClick"
            />
            <q-btn
              v-else
              size="sm"
              :icon="btnProps.icon"
              color="black"
              flat
              round
              dense
              @click="onClick"
            />
          </template>
          <q-carousel-slide
            :name="i"
            :key="i"
            :img-src="item.value"
            v-for="(item, i) in getPublicHeader"
            :style="{
              cursor: item.link_to_open ? 'pointer' : 'default',
            }"
            @click="openImageLink(item.link_to_open)"
          />
        </q-carousel>
      </div>
    </div>

    <div
      class="col-12 row q-mb-lg"
      :class="{
        'q-col-gutter-md': !isMobile,
      }"
    >
      <div class="col-12">
        <pending-docs />
      </div>
    </div>

    <div
      class="col-12 row"
      :class="{
        'q-col-gutter-md': !isMobile,
      }"
    >
      <div class="col-12">
        <AvaibleCompaniesComponent :in_request="getInRequestsDash.companies" />
      </div>
    </div>

    <div
      class="col-12 row"
      :class="{
        'q-col-gutter-md': !isMobile,
        'q-mt-md': isMobile,
      }"
      v-if="Object.keys(getCompaniesRegisteredSelect).length"
    >
      <div class="col-12 col-md-4">
        <q-select
          filled
          clearable
          class="bg-white"
          label="Selecionar marca"
          v-model="selectedCompany"
          :options="getCompaniesRegisteredSelect"
        >
          <template v-slot:option="scope">
            <q-item v-bind="scope.itemProps">
              <q-item-section>
                <q-item-label>{{ scope.opt.label }}</q-item-label>
                <q-item-label caption>{{ scope.opt.description }}</q-item-label>
              </q-item-section>
            </q-item>
          </template>
        </q-select>
      </div>
    </div>

    <div
      class="col-12 row"
      :class="{
        'q-col-gutter-md': !isMobile,
        'q-mt-sm': !isMobile,
        'q-mt-md': isMobile,
      }"
    >
      <div class="col-12 col-md-4">
        <TotalSalesComponent
          :in_request="getInRequestsDash.totalSales"
          class="full-height default-card-border"
          :totalOrders="
            Object.keys(getTotalOrderDash).length
              ? getTotalOrderDash.value.sum_order
              : 0
          "
        />
      </div>
      <div
        class="col-12 col-md-8"
        :class="{
          'q-mt-md': isMobile,
        }"
      >
        <CreditDataComponent
          :in_request="getInRequestsDash.pointsSummary"
          class="full-height default-card-border"
          :creditData="getPointsSummary"
          @change-visibility="changeDataVisibility"
        />
      </div>
    </div>

    <div
      class="col-12 row"
      :class="{
        'q-col-gutter-md': !isMobile,
        'q-mt-sm': !isMobile,
        'q-mt-md': isMobile,
      }"
    >
      <div
        class="col-12 col-md-4"
        :class="{
          'q-mt-md': isMobile,
        }"
      >
        <MyVouchersComponent
          class="full-height default-card-border"
          :allCupons="getAllVouchers"
        />
      </div>
      <div
        class="col-12 col-md-4"
        :class="{
          'q-mt-md': isMobile,
        }"
      >
        <MyLinksComponent
          class="full-height default-card-border"
          :allLinks="getAllLinks"
        />
      </div>

      <div
        class="col-12 col-md-4"
        :class="{
          'q-mt-md': isMobile,
        }"
      >
        <invite class="full-height default-card-border" />
      </div>
    </div>

    <div
      class="col-12 row q-mt-md" id="dash-last-row"
      :class="{
        'q-col-gutter-md': !isMobile,
      }"
    >
      <div class="col-12 col-md-8">
        <checklists />
      </div>

      <div 
      class="col-12 col-md-4 hidden"
        :class="{
          'q-mt-md': isMobile,
        }"
      >
        <drive />
      </div>

      <div
        class="col-12 col-md-4"
        :class="{
          'q-mt-md': isMobile,
        }"
      >
        <visitors-box-component />
      </div>
    </div>

    <div
      class="col-12 q-mt-md row"
      :class="{
        'q-col-gutter-md': !isMobile,
      }"
    >
      <div class="col-12">
        <AvaibleMissionsComponent />
      </div>
    </div>
  </div>

  <!-- Modals -->
  <checklist-banner />
  <firstAcessTutorial />
  <ShareFlipnetComponent />
</template>

<script>
import ShareFlipnetComponent from "../components/ShareFlipnetComponent.vue";
import AvaibleMissionsComponent from "../components/AvaibleMissionsComponent.vue";
import AvaibleCompaniesComponent from "../components/AvaibleCompaniesComponent.vue";
import visitorsBoxComponent from "../components/visitorsBoxComponent";
import TotalSalesComponent from "../components/TotalSalesComponent";
import CreditDataComponent from "../components/CreditDataComponent";
import MyVouchersComponent from "../components/MyVouchersComponent";
import ChecklistBanner from "../../../components/checklistBanner";
import firstAcessTutorial from "../components/firstAcessTutorial";
import MyLinksComponent from "../components/MyLinksComponent";
import Checklists from "../../../components/checklists";
import PendingDocs from "../components/pending-docs";
import Invite from "../components/invite";
import drive from "../components/drive.vue";

import { createNamespacedHelpers } from "vuex-composition-helpers";
import { ref, defineComponent, onMounted, watch } from "vue";
import { useQuasar } from "quasar";

const homeNamespace = createNamespacedHelpers("home"),
  missionNamespace = createNamespacedHelpers("missions");

export default defineComponent({
  name: "NewDashboard",

  components: {
    Invite,
    PendingDocs,
    AvaibleCompaniesComponent,
    AvaibleMissionsComponent,
    visitorsBoxComponent,
    TotalSalesComponent,
    CreditDataComponent,
    MyVouchersComponent,
    firstAcessTutorial,
    MyLinksComponent,
    ChecklistBanner,
    Checklists,
    ShareFlipnetComponent,
    drive
  },

  setup() {
    const slide_header = ref(0);
    const selectedCompany = ref(null);

    const $q = useQuasar();
    const isMobile = $q.screen.width < 700;

    const {
      getAllLinks,
      getAllVouchers,
      getCompaniesList,
      getPointsSummary,
      getTotalOrderDash,
      getInRequestsDash,
      getCompaniesRegisteredSelect,
    } = homeNamespace.useGetters([
      "getAllLinks",
      "getAllVouchers",
      "getCompaniesList",
      "getPointsSummary",
      "getTotalOrderDash",
      "getInRequestsDash",
      "getCompaniesRegisteredSelect",
    ]);

    const { getPublicHeader } = missionNamespace.useGetters([
        "getPublicHeader",
      ]),
      { fetchAvaibleMissions, fetchPublicHeader } = missionNamespace.useActions(
        ["fetchAvaibleMissions", "fetchPublicHeader"]
      );

    const { handleDashboardServices, fetchCompaniesList, fetchPointsSummary } =
      homeNamespace.useActions([
        "handleDashboardServices",
        "fetchCompaniesList",
        "fetchPointsSummary",
      ]);

    const getFilter = (id) => ({
      ["filter[company_id]"]: id,
    });

    const fetchDashboardData = (id = null) => {
      $q.loading.show();
      if (id) {
        const payload = getFilter(id);

        handleDashboardServices(payload).finally(() => $q.loading.hide());
      } else handleDashboardServices().finally(() => $q.loading.hide());
    };

    const changeDataVisibility = (e) => {
      const payload = selectedCompany.value
        ? getFilter(selectedCompany.value.id)
        : null;

      $q.loading.show();
      fetchPointsSummary({ payload, visibility: e }).finally(() =>
        $q.loading.hide()
      );
    };

    const openImageLink = (link) => {
      if (link) window.open(link, "_blank");
    };

    watch(selectedCompany, (newVal) =>
      fetchDashboardData(newVal ? newVal.id : null)
    );

    onMounted(() => {
      $q.loading.show();

      Promise.all([
        fetchPublicHeader({
          target:
            $q.screen.width < 900
              ? "dashboard_slider_main_mobile"
              : "dashboard_slider_main_desktop",
        }),
        fetchCompaniesList(),
        fetchDashboardData(),
        fetchAvaibleMissions(),
      ]).then(() => $q.loading.hide());
    });

    return {
      isMobile,
      getAllLinks,
      getAllVouchers,
      getCompaniesList,
      getPointsSummary,
      getTotalOrderDash,
      getInRequestsDash,
      getPublicHeader,
      changeDataVisibility,
      getCompaniesRegisteredSelect,

      // refs
      selectedCompany,
      slide_header,
      openImageLink,
    };
  },
});
</script>
