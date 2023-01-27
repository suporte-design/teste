<template>
  <div class="content-missions" style="background-color:#F1F1F1;">
    <public-header-component
      :tab="tab"
      @tabChange="tab = $event"
      :logo="getPartnerParentLogo"
    />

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
import { useRoute, useRouter } from "vue-router";
import { onMounted, ref } from "vue";

const { useActions, useGetters } = createNamespacedHelpers("missions");
const partner = createNamespacedHelpers("partner");

export default {
  name: "PublicMissionPage",

  components: {
    PublicHeaderComponent,
    PublicContentsComponent,
    FooterComponent,
  },

  setup() {
    const route = useRoute(),
      router = useRouter(),
      slug = ref(route.params.slugCompany),
      tab = ref("notEnrolled");

    const { getPublicMissions, getPublicFinished } = useGetters([
        "getPublicMissions",
        "getPublicFinished",
      ]),
      { fetchPublicMissions, fetchPublicFinished } = useActions([
        "fetchPublicMissions",
        "fetchPublicFinished",
      ]),
      { fetchPartnerBySlugAction } = partner.useActions([
        "fetchPartnerBySlugAction",
      ]),
      { getPartnerSlug, getPartnerParentLogo } = partner.useGetters([
        "getPartnerSlug",
        "getPartnerParentLogo",
      ]);

    const filter = (value, tab) => {
      const routeParams =
        slug.value == "all"
          ? { page: value }
          : { slug: slug.value, page: value };

      if (tab === "notEnrolled") fetchPublicMissions(routeParams);
      else fetchPublicFinished(routeParams);
    };

    onMounted(async () => {
      if (slug.value != "all")
        await fetchPartnerBySlugAction({ slug: slug.value }).catch(() =>
          router.push({ name: "404" })
        );

      fetchPublicMissions(slug.value == "all" ? {} : { slug: slug.value });
      fetchPublicFinished(slug.value == "all" ? {} : { slug: slug.value });
    });

    return {
      tab,
      slide: ref(1),
      getPublicMissions,
      getPublicFinished,
      getPartnerSlug,
      getPartnerParentLogo,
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
