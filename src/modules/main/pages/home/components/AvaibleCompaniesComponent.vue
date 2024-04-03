<template>
  <div v-if="showOrInRqst()" class="q-mb-lg">
    <DashAreaComponent
      :title="$t('dashboard.flip.my_companies')"
      :titleBorder="false"
      v-if="!in_request"
    >
      <div class="row">
        <div>
          <carousel-multi-itens-component
            :isFullHeight="false"
            :data="getCompaniesList"
            :group-size="$q.screen.width > 900 ? 4 : 1"
            :group-grid="$q.screen.width > 900 ? 'col-md-3' : 'col-md-12'"
            :item-name="'CardFlipPartnerSubscribe'"
          />
        </div>
      </div>
    </DashAreaComponent>
    <DashAreaComponent
      :title="$t('dashboard.flip.my_companies')"
      :titleBorder="false"
      v-else
    >
      <div class="row">
        <div class="full-width">
          <carousel-multi-itens-component
            :isFullHeight="false"
            :data="[1, 2, 3, 4]"
            :group-size="$q.screen.width > 900 ? 4 : 1"
            :group-grid="$q.screen.width > 900 ? 'col-md-3' : 'col-md-12'"
            :item-name="'CardFlipPartnerSubscribeSkeleton'"
          />
        </div>
      </div>
    </DashAreaComponent>
  </div>
</template>

<script>
import CarouselMultiItensComponent from "../components/CarouselMultiItensComponent.vue";
import DashAreaComponent from "../components/DashAreaComponent.vue";

import { createNamespacedHelpers } from "vuex-composition-helpers";
import { defineComponent } from "vue";
import { useQuasar } from "quasar";

const homeNamespace = createNamespacedHelpers("home");

export default defineComponent({
  name: "AvaibleCompaniesComponent",

  components: {
    DashAreaComponent,
    CarouselMultiItensComponent,
  },

  props: {
    in_request: {
      type: Boolean,
      required: true,
    },
  },

  setup(props) {
    const $q = useQuasar();
    const isMobile = $q.screen.width < 700;

    const { getCompaniesList } = homeNamespace.useGetters(["getCompaniesList"]);

    const showOrInRqst = () => {
      if (props.in_request && getCompaniesList.value.length === 0) {
        return true;
      } else if (!props.in_request && getCompaniesList.value.length > 0) {
        return true;
      } else {
        return false;
      }
    };

    return {
      isMobile,
      showOrInRqst,
      getCompaniesList,
    };
  },
});
</script>
