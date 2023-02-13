<template>
  <div class="content-missions container">
    <public-header-component
      :tab="tab"
      @tabChange="tab = $event"
      :logo="getPartnerParentLogo"
    />

    <div class="container" :class="{ 'page-body': $q.platform.is.desktop }">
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
      {{ getPublicHeader }}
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

const { useActions, useGetters } = createNamespacedHelpers("missions"),
  partner = createNamespacedHelpers("partner");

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
      tab = ref("notEnrolled"),
      paramDefault = ref("all");

    const {
        getPublicMissions,
        getPublicFinished,
        getPublicHeader,
      } = useGetters([
        "getPublicMissions",
        "getPublicFinished",
        "getPublicHeader",
      ]),
      {
        fetchPublicMissions,
        fetchPublicFinished,
        fetchPublicHeader,
      } = useActions([
        "fetchPublicMissions",
        "fetchPublicFinished",
        "fetchPublicHeader",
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
        slug.value == paramDefault.value
          ? { page: value }
          : { slug: slug.value, page: value };

      if (tab === "notEnrolled") fetchPublicMissions(routeParams);
      else fetchPublicFinished(routeParams);
    };

    onMounted(async () => {
      if (slug.value != paramDefault.value)
        await fetchPartnerBySlugAction({ slug: slug.value }).catch(() =>
          router.push({ name: "404" })
        );
      fetchPublicMissions(
        slug.value == paramDefault.value ? {} : { slug: slug.value }
      );
      fetchPublicFinished(
        slug.value == paramDefault.value ? {} : { slug: slug.value }
      );
      fetchPublicHeader(
        slug.value == paramDefault.value ? {} : { slug: slug.value }
      );
    });

    return {
      tab,
      slide: ref(1),
      getPublicMissions,
      getPublicFinished,
      getPartnerSlug,
      getPublicHeader,
      getPartnerParentLogo,
      filter,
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
  width: $publicContainer;
  margin: auto;
}
.mobile {
  .page-body {
    width: $publicContainerMob;
    margin: auto;
  }
}
</style>
