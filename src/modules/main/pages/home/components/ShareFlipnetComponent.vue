<template>
  <q-page-sticky position="right" class="page-sticky" :offset="[18, 18]">
    <q-fab icon="thumb_up" direction="left" color="black">
      <q-fab-action
        :key="i"
        color="black"
        :icon="`fab fa-${sn.network}`"
        v-for="(sn, i) in partner.social_networks"
        @click="
          redirect(
            $t(`dashboard.networks.${sn.network}`, { value: sn.content })
          )
        "
      />
    </q-fab>
  </q-page-sticky>
</template>

<script>
import { useGetters } from "vuex-composition-helpers";
import { defineComponent } from "vue";

export default defineComponent({
  name: "ShareFlipnetComponent",

  setup() {
    const { partner } = useGetters({
      partner: "partner/getPartner",
    });

    const redirect = (url) => window.open(url, "_blank");

    return { partner, redirect };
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
