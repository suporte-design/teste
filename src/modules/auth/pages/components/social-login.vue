<template>
  <div class="row justify-end">
    <div class="text-subtitle2 q-ml-sm" v-if="isEnableFacebookLogin">
      {{ $t("login.connect_with") }}
    </div>
    <div class="q-pa-md q-gutter-sm">
      <q-btn
        @click="open('facebook')"
        round
        color="primary"
        icon="facebook"
        v-if="isEnableFacebookLogin"
      />
      <q-btn
        v-if="false"
        @click="open('twitter')"
        round
        color="info"
        glossy
        icon="fab fa-twitter"
      />
      <q-btn
        v-if="false"
        @click="open('google')"
        round
        color="deep-orange-9"
        icon="fab fa-google"
      />
    </div>
  </div>
</template>

<script>
import { useRoute, useRouter } from "vue-router";
import { baseURL } from "@/shared/http/api";
import { ref, onMounted } from "vue";
import axios from "axios";

export default {
  name: "SocialLogin",

  setup() {
    const apiLogins = ref(null),
      routes = useRouter(),
      route = useRoute(),
      isEnableFacebookLogin = ref(false);

    const redirect_url = routes.resolve({
        name: "save.token",
        params: {
          slug: route.params.slug,
          token: ":token",
        },
      }),
      redirect_url_no_user = routes.resolve({
        name: "sign.up",
        params: {
          slug: route.params.slug,
        },
      }),
      redirect_url_on_error = routes.resolve({
        name: "login",
        params: {
          slug: route.params.slug,
        },
      });

    const getLink = (type) => {
        let BaseUrl =
          location.href.search("localhost") > 0
            ? "http://localhost:8090"
            : `${baseURL}`;

        let endpoint =
          "/web/auth/social/login/" + route.params.slug + "/" + type;

        let params = new URLSearchParams({
          callback_url: window.location.origin + redirect_url.href,
          redirect_url_no_user:
            window.location.origin + redirect_url_no_user.href,
          redirect_url_on_error:
            window.location.origin + redirect_url_on_error.href,
        });
        return BaseUrl + endpoint + "?" + params;
      },
      open = (type) => (window.location.href = getLink(type));

    const verifySocialLogin = (slug) => {
      axios
        .get(
          `${baseURL}/api/v1/parameters/p/${slug}/login_with_social_networks`
        )
        .then((res) => {
          isEnableFacebookLogin.value = JSON.parse(
            res.data.value
          ).social_networks.facebook;
        })
        .catch(() => {
          isEnableFacebookLogin.value = !isEnableFacebookLogin.value;
        });
    };

    onMounted(() => {
      verifySocialLogin(route.params.slug);
    });

    return {
      apiLogins,
      getLink,
      open,
      isEnableFacebookLogin,
    };
  },
};
</script>

<style scoped>
.text-subtitle2 {
  color: #2e3f65 !important;
  font-size: 14px;
  align-self: center;
  font-weight: 200;
}
</style>
