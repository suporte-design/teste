<template>
  <div class="content-missions bg-grey-4">
    <!-- <public-header-component @tabChange="tab = $event" /> -->

    <div
      class="bg-grey-4 q-pt-lg"
      v-if="Object.keys(getShowPublicMission).length"
      :class="$q.platform.is.mobile ? 'q-pa-md' : 'page-body'"
    >
      <div class="row no-wrap justify-between q-pa-sm bg-white default-rounded">
        <q-btn
          flat
          icon="reply"
          color="black-11"
          @click="getPublicReturn()"
          :label="$t('global.back')"
        />
        <div>
          <q-img
            style="width: 90px; margin-right: 20px;"
            :src="getShowPublicMission.partner.logo_foto_link"
          />
        </div>
      </div>

      <div class="q-mt-lg">
        <show-mission-header-component :mission="getShowPublicMission" />
      </div>
      <div class="row q-mt-lg wrap-reverse">
        <show-mission-body-component
          @wantEnroll="alertModal = true"
          :mission="getShowPublicMission"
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
// import PublicHeaderComponent from "./components/internal-components/PublicHeaderComponent.vue";
import PublicAlertComponent from "./components/item-components/PublicAlertComponent.vue";
import ShowMissionHeaderComponent from "./components/ShowMissionHeaderComponent.vue";
import ShowMissionBodyComponent from "./components/ShowMissionBodyComponent.vue";
import FooterComponent from "../../components/FooterComponent.vue";
import { createNamespacedHelpers } from "vuex-composition-helpers";
import { useRoute, useRouter } from "vue-router";
import { onMounted, ref } from "vue";
import { LocalStorage } from "quasar";

const { useActions, useGetters } = createNamespacedHelpers("missions");

export default {
  name: "PublicMissionPage",

  components: {
    //  PublicHeaderComponent,
    ShowMissionHeaderComponent,
    ShowMissionBodyComponent,
    PublicAlertComponent,
    FooterComponent,
  },

  setup() {
    const route = useRoute(),
      router = useRouter(),
      alertModal = ref(false),
      { getShowPublicMission } = useGetters(["getShowPublicMission"]),
      { fetchShowPublic } = useActions(["fetchShowPublic"]);

    const getPublicReturn = () => {
      const slug = LocalStorage.getItem("returnPublic");
      router.push({
        name: "public.missions",
        params: { slugCompany: slug ? slug : "all" },
      });
    };

    onMounted(() => fetchShowPublic({ slug: route.params.slug }));

    return {
      alertModal,
      getShowPublicMission,
      getPublicReturn,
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
