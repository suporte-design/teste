<template>
  <div class="content-missions bg-grey-4">
    <public-header-component @tabChange="tab = $event" />

    <div
      class="bg-grey-4"
      :class="$q.platform.is.mobile ? 'q-pa-md' : 'page-body'"
    >
      <div class="q-pa-sm q-mt-lg bg-white default-rounded">
        <div class="row no-wrap justify-between">
          <q-btn
            flat
            icon="reply"
            color="black-11"
            :to="{ name: 'public.missions' }"
            :label="$t('global.back')"
          />
          <div>
            <q-img
              style="width: 90px; margin-right: 20px;"
              v-if="Object.keys(getShowPublicMission).length"
              :src="getShowPublicMission.partner.logo_foto_link"
            />
          </div>
        </div>
      </div>

      <div class="q-mt-lg">
        <show-mission-header-component
          :mission="getShowPublicMission"
          v-if="Object.keys(getShowPublicMission).length"
        />
      </div>
      <div class="row q-mt-lg wrap-reverse">
        <show-mission-body-component
          @wantEnroll="alertModal = true"
          :mission="getShowPublicMission"
          v-if="Object.keys(getShowPublicMission).length"
        />
      </div>
    </div>
    <footer-component />
  </div>
  <public-alert-component
    v-if="Object.keys(getShowPublicMission).length"
    v-model="alertModal"
    :slug="getShowPublicMission.slug"
    :company_slug="getShowPublicMission.partner.slug"
    :requirements="getShowPublicMission.requirements"
  />
</template>

<script>
import PublicHeaderComponent from "./components/internal-components/PublicHeaderComponent.vue";
import PublicAlertComponent from "./components/item-components/PublicAlertComponent.vue";
import ShowMissionHeaderComponent from "./components/ShowMissionHeaderComponent.vue";
import ShowMissionBodyComponent from "./components/ShowMissionBodyComponent.vue";
import FooterComponent from "../../components/FooterComponent.vue";
import { createNamespacedHelpers } from "vuex-composition-helpers";
import { useRoute } from "vue-router";
import { onMounted, ref } from "vue";

const { useActions, useGetters } = createNamespacedHelpers("missions");

export default {
  name: "PublicMissionPage",

  components: {
    PublicHeaderComponent,
    ShowMissionHeaderComponent,
    ShowMissionBodyComponent,
    PublicAlertComponent,
    FooterComponent,
  },

  setup() {
    const route = useRoute(),
      alertModal = ref(false),
      { getShowPublicMission } = useGetters(["getShowPublicMission"]),
      { fetchShowPublic } = useActions(["fetchShowPublic"]);

    onMounted(() => fetchShowPublic({ slug: route.params.slug }));

    return {
      alertModal,
      getShowPublicMission,
    };
  },
};
</script>

<style scoped lang="scss">
.page-body {
  width: 85%;
  margin: auto;
}
</style>
