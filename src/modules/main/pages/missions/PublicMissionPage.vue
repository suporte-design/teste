<template>
  <div class="content-missions" style="background-color:#F1F1F1;">
    <public-header-component :tab="tab" @tabChange="tab = $event" />

    <div
      style="background-color:#F1F1F1;"
      :class="$q.platform.is.mobile ? '' : 'page-body'"
    >
      <div class="q-pr-lg q-pl-lg q-mt-lg">
        <q-carousel
          v-model="slide"
          :autoplay="true"
          transition-prev="slide-right"
          transition-next="slide-left"
          @mouseleave="autoplay = true"
          @mouseenter="autoplay = false"
        >
          <q-carousel-slide
            :name="1"
            :img-src="
              $q.platform.is.mobile
                ? '/missions-icons/banner-mobile.jpg'
                : 'https://flipnet-assets.s3.sa-east-1.amazonaws.com/missions/public/SALESALESALE+(1).jpg'
            "
          />
        </q-carousel>
      </div>
      <q-tab-panels class="bg-transparent" v-model="tab" animated>
        <q-tab-panel name="notEnrolled">
          <public-contents-component
            :tab="tab"
            @changeCurrent="filter($event, 'notEnrolled')"
            :last_page="getPublicMissions.last_page"
            :not_enrolled="getPublicMissions.data"
          />
        </q-tab-panel>
        <q-tab-panel name="finished">
          <public-contents-component
            :tab="tab"
            @changeCurrent="filter($event, 'finished')"
            :last_page="getPublicFinished.last_page"
            :not_enrolled="getPublicFinished.data"
          />
        </q-tab-panel>
      </q-tab-panels>
    </div>
    <footer-component />
  </div>
</template>

<script>
import PublicHeaderComponent from "./components/internal-components/PublicHeaderComponent.vue";
import PublicContentsComponent from "./components/PublicContentsComponent.vue";
import { createNamespacedHelpers } from "vuex-composition-helpers";
import FooterComponent from "../../components/FooterComponent.vue";
import { onMounted, ref } from "vue";
import { useRoute } from "vue-router";

const { useActions, useGetters } = createNamespacedHelpers("missions");

export default {
  name: "PublicMissionPage",

  components: {
    PublicHeaderComponent,
    PublicContentsComponent,
    FooterComponent,
  },

  setup() {
    const route = useRoute(),
      slug = route.params.slug;

    const { getPublicMissions, getPublicFinished } = useGetters([
        "getPublicMissions",
        "getPublicFinished",
      ]),
      { fetchPublicMissions, fetchPublicFinished } = useActions([
        "fetchPublicMissions",
        "fetchPublicFinished",
      ]),
      tab = ref("notEnrolled");

    const filter = (value, tab) => {
      const routeParams =
        slug == "all" ? { page: value } : { slug, page: value };

      if (tab === "notEnrolled") fetchPublicMissions(routeParams);
      else fetchPublicFinished(routeParams);
    };

    onMounted(() => {
      fetchPublicMissions(slug == "all" ? {} : { slug });
      fetchPublicFinished(slug == "all" ? {} : { slug });
    });

    return {
      tab,
      slide: ref(1),
      getPublicMissions,
      getPublicFinished,
      filter,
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
