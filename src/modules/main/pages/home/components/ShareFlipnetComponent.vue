<template>
  <q-page-sticky
    position="right"
    class="page-sticky"
    :offset="[18, 18]"
    v-if="in_request"
  >
    <q-fab icon="thumb_up" direction="left" color="black">
      <q-fab-action
        :key="i"
        color="black"
        :icon="sn.icon"
        v-for="(sn, i) in formatNetworks(partner.social_networks, links)"
        @click="redirect(sn.link)"
      />
    </q-fab>
  </q-page-sticky>
</template>

<script>
import { useGetters, useActions } from "vuex-composition-helpers";
import { defineComponent, onMounted, ref } from "vue";
import { useI18n } from "vue-i18n";

export default defineComponent({
  name: "ShareFlipnetComponent",

  setup() {
    const { t } = useI18n(),
      in_request = ref(false);

    const { fetchParametersByKeys } = useActions({
        fetchParametersByKeys: "views/fetchParametersByKeys",
      }),
      { partner, links } = useGetters({
        partner: "partner/getPartner",
        links: "views/getCardLink",
      });

    const formatNetworks = (partnerNetworks, groups) => {
      let formatedNetworks = [];

      partnerNetworks.forEach((sn) => {
        formatedNetworks.push({
          icon: `fab fa-${sn.network}`,
          link: t(`dashboard.networks.${sn.network}`, { value: sn.content }),
        });
      });

      groups.forEach((group) => {
        formatedNetworks.push({
          icon: `fab fa-${group.icon.replace("_group", "")}`,
          link: group.value,
        });
      });

      return formatedNetworks;
    };

    onMounted(() => {
      fetchParametersByKeys({
        keys: ["whatsapp_group", "telegram_group"],
      }).finally(() => (in_request.value = true));
    });

    return {
      partner,
      links,
      in_request,
      formatNetworks,
      redirect: (url) => window.open(url, "_blank"),
    };
  },
});
</script>

<style lang="scss" scoped>
.page-sticky {
  margin-top: -100px !important;
  opacity: 0.5;
}
.page-sticky:hover {
  opacity: 1;
  transition: 0.5s;
}
</style>
