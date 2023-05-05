<template>
  <div
    v-if="in_request"
    class="
      full-width full-height
      bg-grey-3
      relative-position
      column
      justify-between
    "
  >
    <q-skeleton
      class="absolute-top"
      width="100%"
      height="100%"
      animation="blink"
    />
    <q-skeleton type="text" width="150px" />
    <div class="justify-center full-width row items-center">
      <q-skeleton type="QAvatar" size="10em" />
    </div>
    <div class="row justify-around no-padding">
      <q-skeleton width="100%" height="40px" />
    </div>
  </div>
  <div
    v-else
    class="card-invite row justify-between q-pa-md bg-white text-ds-grey"
  >
    <page-title
      class="q-mb-lg"
      :title="$t('dashboard.invite_title', { value: maxValue })"
      :title-class="{ 'title-small': true }"
      :tooltip="bonusInviteHelp"
      :floating="false"
    >
    </page-title>

    <div class="full-width row text-center justify-center q-ma-lg">
      <q-knob
        show-value
        font-size="16px"
        class="q-ma-md"
        readonly
        v-model="percent"
        size="180px"
        :thickness="0.03"
        color="blue-grey-4"
        track-color="grey-3"
      >
        <q-item-label style="font-size: 25px">
          {{ valueBase }} / {{ maxValue }}
        </q-item-label>
      </q-knob>
    </div>
    <bar-share
      color="#79899d"
      class="full-width"
      :title="message"
      :link="signUpRouteOptional ? signUpRouteOptional : signUpRoute.url"
    />
  </div>
</template>

<script>
import {
  createNamespacedHelpers,
  useGetters,
  useActions,
} from "vuex-composition-helpers";
import PageTitle from "@/modules/main/components/page-title";
import BarShare from "@/modules/main/components/barShare";
import { baseURL } from "@/shared/http/api";
import { useRouter } from "vue-router";
import { onMounted, ref } from "vue";
import axios from "axios";

const namespacedHelpers = createNamespacedHelpers("home");
const namespacedPartner = createNamespacedHelpers("partner");

export default {
  components: { BarShare, PageTitle },

  setup() {
    const in_request = ref(true),
      signUpRouteOptional = ref("");

    const valueBase = ref(0),
      maxValue = ref(0),
      message = ref(""),
      percent = ref(0),
      { invites } = namespacedHelpers.useGetters({
        invites: "getInvites",
      }),
      { partner_slug, user_slug } = useGetters({
        partner_slug: "partner/getPartnerSlug",
        user_slug: "auth/userSlug",
      }),
      { bonusInviteHelp } = namespacedPartner.useGetters({
        bonusInviteHelp: "getPartnerBonusInviteHelp",
      });

    const fetchParam = (param) =>
      axios.get(
        `${baseURL}/api/v1/parameters/p/${partner_slug.value}/${param}`
      );

    const { fetchInvites } = useActions({
        fetchInvites: "home/fetchInvites",
      }),
      router = useRouter();

    const signUpRoute = router.resolve({
      name: "sign.up",
      params: {
        slug: partner_slug.value,
      },
      query: {
        indicated_by: user_slug.value,
      },
    });

    signUpRoute.url = window.location.origin + signUpRoute.href;

    fetchInvites()
      .then(() => {
        if (invites.value) {
          valueBase.value = invites.value[0].invitesAccepted;
          maxValue.value = invites.value[1].total;
          message.value = invites.value[2].message;
          percent.value = ((valueBase.value / maxValue.value) * 100).toFixed(2);
        }
      })
      .finally(() => (in_request.value = false));

    onMounted(() => {
      fetchParam("refirect_signup").then(
        (res) =>
          (signUpRouteOptional.value =
            res.data.value == "application"
              ? ""
              : res.data.value + `?indicated_by=${user_slug.value}`)
      );
    });

    return {
      signUpRoute,
      signUpRouteOptional,
      in_request,
      maxValue,
      valueBase,
      percent,
      message,
      PageTitle,
      bonusInviteHelp,
    };
  },
};
</script>

<style scoped>
.card-invite .title {
  text-transform: uppercase;
  font-size: 15px;
}
</style>
