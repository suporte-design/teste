<template>
  <!--
  <div class="container">
    <div
      class="q-pt-lg"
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
            :src="getImage(getShowPublicMission.partner.logo_foto_link)"
          />
          <q-img
            style="width: 90px; margin-right: 20px;"
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/Android_O_Preview_Logo.png/1024px-Android_O_Preview_Logo.png"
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
    :mission_title="getShowPublicMission.title"
    :slug="getShowPublicMission.slug"
    :company_slug="getShowPublicMission.partner.slug"
    :requirements="getShowPublicMission.requirements"
  /> -->
  <div class="q-pa-xl">
    <pre>{{ getShowPublicMission }}</pre>
  </div>
</template>

<script>
// import PublicAlertComponent from "./components/item-components/PublicAlertComponent.vue";
//import ShowMissionHeaderComponent from "./components/ShowMissionHeaderComponent.vue";
//import ShowMissionBodyComponent from "./components/ShowMissionBodyComponent.vue";
//import FooterComponent from "../../components/FooterComponent.vue";
import { createNamespacedHelpers } from "vuex-composition-helpers";
import { useRoute /**useRouter */ } from "vue-router";
// import { LocalStorage } from "quasar";
import { onMounted /* ref*/ } from "vue";

const { useActions, useGetters } = createNamespacedHelpers("missions");
// UseAssents = createNamespacedHelpers("assents");

export default {
  name: "PublicMissionPage",

  // components: {
  //  PublicHeaderComponent,
  // ShowMissionHeaderComponent,
  //  ShowMissionBodyComponent,
  //  PublicAlertComponent,
  //  FooterComponent,
  // },

  setup() {
    const { getShowPublicMission } = useGetters(["getShowPublicMission"]),
      { fetchShowPublic } = useActions(["fetchShowPublic"]),
      // router = useRouter(),
      route = useRoute();
    /*      

    const route = useRoute(),
      alertModal = ref(false),
      { ImgNotFound } = UseAssents.useGetters(["ImgNotFound"]),


    const getPublicReturn = () => {
      const slug = LocalStorage.getItem("returnPublic");
      router.push({
        name: "public.missions",
        params: { slugCompany: slug ? slug : "all" },
      });
    };

    const getImage = (image) => ImgNotFound; // (image ? image : ImgNotFound);


*/ onMounted(
      async () => await fetchShowPublic({ slug: route.params.slug })
    );
    return {
      getShowPublicMission,
      //alertModal,
      //getImage,
      //getShowPublicMission,
      // getPublicReturn,
    };
  },
};
</script>

<style scoped lang="scss">
@import "src/styles/app.scss";
.container {
  background-color: $publicBackgroundColor;
}
.page-body {
  width: 85%;
  margin: auto;
}
</style>
