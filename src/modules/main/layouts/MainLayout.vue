<template>
  <div
    class="q-pa-md"
    v-if="layoutConfig"
    :style="`background-color: ${layoutConfig.body_background}`"
  >
    <q-layout view="lHh Lpr lff">
      <q-header
        bordered
        :style="`background-color: ${layoutConfig.navbar_background}`"
      >
        <q-toolbar class="q-pr-lg row text-cs-black">
          <q-btn
            flat
            round
            dense
            icon="menu"
            class="mobile-only"
            @click="
              drawer = !drawer;
              miniState = false;
            "
          />
          <q-btn
            dense
            flat
            round
            size="12px"
            color="grey-10"
            @click="miniState = !miniState"
            :icon="miniState ? 'chevron_right' : 'chevron_left'"
            class="q-card--bordered mini-close-button-custom desktop-only bg-white"
          />
          <div class="row justify-center width-fit-content-flex">
            <q-item :to="{ name: 'dashboard' }">
              <q-img
                fit="contain"
                :width="$q.platform.is.mobile ? '60px' : '100px'"
                :src="logo"
              />
            </q-item>
          </div>
          <div class="q-gutter-sm row items-center no-wrap">
            <card-stores />
            <card-cluster v-if="false" />
            <card-notifications />
            <template v-if="partner.slug == 'flipnet' || getSwitchCompanies()">
              <q-separator vertical />
              <list-my-companies />
            </template>

            <q-separator vertical />
            <card-user />
          </div>
        </q-toolbar>
      </q-header>
      <q-drawer
        bordered
        :width="200"
        show-if-above
        v-model="drawer"
        :mini="miniState"
        :breakpoint="400"
        :style="`background-color: ${layoutConfig.menu_itens_background}`"
      >
        <user-info
          :mini-state="miniState"
          style="z-index: 1;"
          :style="`background-color: ${layoutConfig.menu_top_background}`"
        />
        <menu-list
          :mini-state="miniState"
          style="z-index: 2;"
          :listColor="layoutConfig.menu_itens_text_color"
        />
      </q-drawer>
      <q-page-container>
        <q-page padding :style-fn="myTweak">
          <router-view></router-view>
        </q-page>
        <footer-component />
      </q-page-container>
    </q-layout>
    <user-terms-check />
  </div>
</template>

<script>
import { getSwitchCompanies } from "@/shared/helpers/switchCompaniesHelper";
import { createNamespacedHelpers } from "vuex-composition-helpers";
import UserTermsCheck from "@/modules/main/views/userTermsCheck";
import FooterComponent from "../components/FooterComponent.vue";
import cardNotifications from "../views/card-notifications";
import CardCluster from "@/modules/main/views/card-cluster";
import CardStores from "@/modules/main/views/card-stores";
import UserInfo from "@/modules/main/views/user-info";
import ListMyCompanies from "../views/list-my-companies";
import cardUser from "../views/card-user";
import menuList from "../views/menu-list";
import { onMounted, ref } from "vue";
import helpers from "@/shared/helpers";

const { getCustomLayout } = helpers.customLayout;

const partnerNamespace = createNamespacedHelpers("partner"),
  authNamespace = createNamespacedHelpers("auth");

export default {
  name: "MainLayout",

  components: {
    menuList,
    cardUser,
    UserInfo,
    CardStores,
    CardCluster,
    UserTermsCheck,
    cardNotifications,
    FooterComponent,
    ListMyCompanies,
  },

  setup() {
    const miniState = ref(true),
      drawer = ref(false);
    const layoutConfig = ref(null);

    document.body.classList.add("theme-light-dark");

    const { partner, logo } = partnerNamespace.useGetters({
        partner: "getPartner",
        logo: "getPartnerParentLogo",
      }),
      { user } = authNamespace.useState(["user"]);

    onMounted(() => {
      layoutConfig.value = getCustomLayout();
    });

    return {
      user,
      logo,
      drawer,
      partner,
      miniState,
      layoutConfig,
      getSwitchCompanies,
      myTweak: () => ({ minHeight: "65vh" }),
    };
  },
};
</script>

<style lang="scss" scoped>
.mini-close-button-custom {
  position: absolute;
  left: -15px;
}
.mini-close-button {
  top: 100px;
  right: -10px;
}
.fat {
  height: calc(100% - 150px);
  margin-top: 100px;
}
.q-drawer .q-ripple {
  display: none;
}
</style>
