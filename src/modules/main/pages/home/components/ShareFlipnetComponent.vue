<template>
  <q-page-sticky
    position="right"
    class="page-sticky"
    :offset="[18, 18]"
    v-if="in_request"
  >
    <q-fab icon="add" direction="left" color="black">
      <q-fab-action
        :key="i"
        color="black"
        :icon="sn.icon"
        v-for="(sn, i) in formatNetworks(links)"
        @click="redirect(sn.link)"
      >
        <q-tooltip class="bg-black">
          {{ sn.message }}
        </q-tooltip>
      </q-fab-action>
    </q-fab>
  </q-page-sticky>
</template>

<script>
import { useGetters, useActions } from "vuex-composition-helpers";
import { defineComponent, onMounted, ref } from "vue";

export default defineComponent({
  name: "ShareFlipnetComponent",

  setup() {
    const in_request = ref(false);

    const { fetchParametersByKeys } = useActions({
        fetchParametersByKeys: "views/fetchParametersByKeys",
      }),
      { partner, links } = useGetters({
        partner: "partner/getPartner",
        links: "views/getCardLink",
      });

    const formatNetworks = (groups) => {
      let formatedNetworks = [];

      groups.forEach((group) => {
        formatedNetworks.push({
          icon: `fab fa-${group.icon.replace("_group", "")}`,
          link: group.value,
          message: `Grupo do ${group.icon.replace("_group", "")}`,
        });
      });

      return formatedNetworks.filter((e) => e.link);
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
