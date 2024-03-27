<template>
  <div class="row">
    <div
      class="col-12 row"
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
        'q-mt-sm': !isMobile,
        'q-mt-md': isMobile,
      }"
    >
      <div class="col-12 col-md-4">
        <q-select
          filled
          clearable
          v-model="model"
          :options="options"
          label="Selecionar marca"
          class="bg-white"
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
      <div class="col-12 col-md-4">
        <TotalSalesComponent class="full-height default-card-border" />
      </div>
      <div
        class="col-12 col-md-8"
        :class="{
          'q-mt-md': isMobile,
        }"
      >
        <CreditDataComponent class="full-height default-card-border" />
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

    <div class="col-12 q-mt-lg">
      <div
        class="col-12 row"
        :class="{
          'q-col-gutter-md': !isMobile,
        }"
      >
        <page-title
          class="dash-title"
          v-if="getCompaniesList.length"
          :title="$t('dashboard.flip.my_companies')"
        />
      </div>
      <div class="q-mb-lg">
        <carousel-multi-itens-component
          :item-name="'CardFlipPartnerSubscribe'"
          :data="getCompaniesList"
          :group-size="
            $q.screen.width > 1200
              ? 4
              : $q.screen.width < 1200 && $q.screen.width > 900
              ? 3
              : 1
          "
          :group-grid="
            $q.screen.width > 1200
              ? 'col-md-3'
              : $q.screen.width < 1200 && $q.screen.width > 900
              ? 'col-md-4'
              : 'col-md-12'
          "
          v-if="getCompaniesList.length"
        />
      </div>
    </div>
  </div>
</template>

<script>
import CarouselMultiItensComponent from "../components/CarouselMultiItensComponent.vue";
// import PageTitle from "@/modules/main/components/page-title";

import TotalSalesComponent from "../components/TotalSalesComponent";
import CreditDataComponent from "../components/CreditDataComponent";
import MyVouchersComponent from "../components/MyVouchersComponent";
import MyLinksComponent from "../components/MyLinksComponent";
import PendingDocs from "../components/pending-docs";
import Invite from "../components/invite";

import { createNamespacedHelpers } from "vuex-composition-helpers";
import { ref, defineComponent, onMounted } from "vue";
import { useQuasar } from "quasar";

const dashNamespace = createNamespacedHelpers("home");

export default defineComponent({
  name: "NewDashboard",

  components: {
    // PageTitle,
    CarouselMultiItensComponent,
    //--------------------------------
    Invite,
    PendingDocs,
    TotalSalesComponent,
    CreditDataComponent,
    MyVouchersComponent,
    MyLinksComponent,
  },

  setup() {
    const q = useQuasar();

    const isMobile = q.screen.width < 700;

    const {
      getAllLinks,
      getAllVouchers,
      getCompaniesList,
    } = dashNamespace.useGetters([
      "getAllLinks",
      "getAllVouchers",
      "getCompaniesList",
    ]);

    const {
      fetchAllLinks,
      fetchAllVouchers,
      fetchCompaniesList,
    } = dashNamespace.useActions([
      "fetchAllLinks",
      "fetchAllVouchers",
      "fetchCompaniesList",
    ]);

    onMounted(() => {
      fetchAllLinks();
      fetchAllVouchers();
      fetchCompaniesList(); //.then(() => (in_request_register.value = true));
    });

    return {
      isMobile,
      getAllLinks,
      getAllVouchers,
      getCompaniesList,

      // Teste select
      model: ref(null),
      options: ["Google", "Facebook", "Twitter", "Apple", "Oracle"],
    };
  },
});
</script>
