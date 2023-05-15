<template>
  <div>
    <dash-title class="q-mb-lg" />

    <div class="q-mb-lg">
      <pending-docs />
    </div>

    <div class="q-mb-lg">
      <carouselComponent />
    </div>

    <div>
      <page-title
        class="q-pl-lg dash-title"
        :title="$t('programas que estou participando')"
      />
      <carousel-multi-itens-component
        :data="itens"
        :group-size="$q.screen.width > 900 ? 4 : 1"
        :item-name="'CardFlipPartnerActive'"
        class="q-mt-lg"
      />
    </div>

    <div>
      <page-title class="q-pl-lg dash-title" :title="$t('oportunidades')" />
      <carousel-multi-itens-component
        :data="itens"
        :group-size="$q.screen.width > 900 ? 4 : 1"
        :item-name="'CardFlipPartnerSubscribe'"
        class="q-mt-lg"
      />
    </div>

    <div class="row full-height q-col-gutter-sm">
      <div class="col-8">
        <div class="bg-white full-height img-container">
          <q-img src="./banner-teste.png" />
        </div>
      </div>
      <div class="col-4">
        <invite class="full-height default-card-border" />
      </div>
    </div>

    <div class="q-mt-lg">
      <page-title class="q-pl-lg dash-title" :title="$t('últimas missões')" />
      <div class="row dash-grid full-height q-col-gutter-sm">
        <div class="col-2" v-for="(e, i) in [1, 2]" :key="i">
          <q-card flat>
            <q-item>
              <q-item-section avatar>
                <q-avatar>
                  <img src="https://cdn.quasar.dev/img/avatar2.jpg" />
                </q-avatar>
              </q-item-section>

              <q-item-section>
                <q-item-label>Title</q-item-label>
                <q-item-label caption>Subhead</q-item-label>
              </q-item-section>
            </q-item>
            <img
              src="https://cdn.quasar.dev/img/parallax2.jpg"
              class="q-pr-md q-pl-md"
            />
            <q-card-section class="row">
              <q-badge color="grey"
                ><q-icon name="event" /> {{ "23/05/2023" }}</q-badge
              >
              <q-space />
              <q-btn dense label="detalhes" color="black" />
            </q-card-section>
          </q-card>
        </div>
      </div>
    </div>
  </div>

  <q-page-sticky position="bottom-right" :offset="[18, 18]">
    <q-fab icon="thumb_up" direction="left" color="black">
      <q-fab-action color="black" icon="person_add" />
      <q-fab-action color="black" icon="mail" />
    </q-fab>
  </q-page-sticky>
</template>

<script>
import carouselComponent from "../components/carouselComponent";
import PageTitle from "@/modules/main/components/page-title";
import PendingDocs from "../components/pending-docs";
import Invite from "../components/invite";
import { ref } from "vue";

import { createNamespacedHelpers } from "vuex-composition-helpers";
import CarouselMultiItensComponent from "../components/CarouselMultiItensComponent.vue";

const partnerNamespace = createNamespacedHelpers("partner");

export default {
  name: "FlipPartnerDashboard",

  components: {
    Invite,
    PageTitle,
    PendingDocs,
    carouselComponent,
    CarouselMultiItensComponent,
  },

  setup() {
    const { partner, logo } = partnerNamespace.useGetters({
      partner: "getPartner",
      logo: "getPartnerParentLogo",
    });

    const itens = ref([
      {
        image: logo.value,
        description:
          "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry' standar dummy text ever since the 1500s Lorem Ipsum has been the industry' standar dummy text ever since the 1500s",
      },
      {
        image: logo.value,
        description:
          "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry' standar dummy text ever since the 1500s",
      },
      {
        image: logo.value,
        description:
          "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry' standar dummy text ever since the 1500s",
      },
      {
        image: logo.value,
        description:
          "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry' standar dummy text ever since the 1500s",
      },
      {
        image: logo.value,
        description:
          "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry' standar dummy text ever since the 1500s",
      },
      {
        image: logo.value,
        description:
          "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry' standar dummy text ever since the 1500s",
      },
      {
        image: logo.value,
        description:
          "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry' standar dummy text ever since the 1500s",
      },
      {
        image: logo.value,
        description:
          "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry' standar dummy text ever since the 1500s",
      },
      {
        image: logo.value,
        description:
          "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry' standar dummy text ever since the 1500s",
      },
    ]);

    return {
      logo,
      itens,
      partner,
      slide: ref(1),
    };
  },
};
</script>

<style lang="scss" scoped>
.img-container {
  display: flex;
  align-items: center;
  justify-content: center;
}

.dash-title {
  margin-bottom: -20px;
}

.dash-grid {
  padding-top: 35px;
}

@media screen and (max-width: 900px) {
  .dash-grid {
    [class*="col-"] {
      width: 100%;
    }
  }
}
</style>
