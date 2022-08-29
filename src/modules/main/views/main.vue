<template>
  <div class="q-pa-md bg-system-back">
    <q-layout view="lHh Lpr lff">
      <q-header bordered class="bg-white">
        <q-toolbar class="q-pr-lg row text-cs-black">
          <q-btn
            class="mobile-only"
            flat
            @click="
              drawer = !drawer;
              miniState = false;
            "
            round
            dense
            icon="menu"
          />
          <q-btn
            flat
            @click="miniState = !miniState"
            round
            class="q-card--bordered mini-close-button-custom desktop-only bg-white"
            color="grey-10"
            size="12px"
            dense
            :icon="miniState ? 'chevron_right' : 'chevron_left'"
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
            <q-separator vertical />
            <card-user />
          </div>
        </q-toolbar>
      </q-header>
      <q-drawer
        v-model="drawer"
        show-if-above
        :mini="miniState"
        bordered
        :width="200"
        :breakpoint="400"
      >
        <user-info :mini-state="miniState" style="z-index: 1;" />
        <menu-list :mini-state="miniState" style="z-index: 2;" />
      </q-drawer>
      <q-page-container>
        <breadcrumbs v-if="false" />
        <q-icon
          v-if="false"
          @click="changeTheme"
          style="
                position: absolute;
                right: 0;
                cursor: pointer;
                font-size: 27px;
                background: #e6e8e8;
                border-radius: 50%;
                color: #b4b3b1;
                padding: 7px;
                top: 43px;
            "
          name="nightlight_round"
        />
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
import { ref } from "vue";
import menuList from "./menu-list";
import breadcrumbs from "./breadcrumbs";
import cardUser from "./card-user";
import cardNotifications from "./card-notifications";
import CardCluster from "@/modules/main/views/card-cluster";
import CardStores from "@/modules/main/views/card-stores";
import UserInfo from "@/modules/main/views/user-info";
import UserTermsCheck from "@/modules/main/views/userTermsCheck";
import FooterComponent from "../components/FooterComponent.vue";
import { createNamespacedHelpers } from "vuex-composition-helpers";
const partnerNamespace = createNamespacedHelpers("partner");
export default {
  components: {
    UserTermsCheck,
    UserInfo,
    CardStores,
    CardCluster,
    menuList,
    breadcrumbs,
    cardUser,
    cardNotifications,
    FooterComponent,
  },
  setup() {
    document.body.classList.add("theme-light-dark");
    const miniState = ref(true),
      drawer = ref(false),
      { partner, logo } = partnerNamespace.useGetters({
        partner: "getPartner",
        logo: "getPartnerParentLogo",
      });
    return {
      partner,
      changeTheme: function() {
        if (document.body.classList.contains("theme-light-dark")) {
          document.body.classList.remove("theme-light-dark");
          document.body.classList.add("theme-light");
        } else {
          document.body.classList.remove("theme-light");
          document.body.classList.add("theme-light-dark");
        }
      },
      myTweak() {
        // "offset" is a Number (pixels) that refers to the total
        // height of header + footer that occupies on screen,
        // based on the QLayout "view" prop configuration

        // this is actually what the default style-fn does in Quasar
        return { minHeight: "65vh" };
      },
      logo,
      drawer,
      miniState,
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
