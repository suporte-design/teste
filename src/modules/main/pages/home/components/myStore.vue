<template>
  <div
    v-if="in_request"
    class="my-store-skeleton full-width full-height bg-grey-3 relative-position row items-center"
    :class="{
      'no-wrap justify-around ': !$q.platform.is.mobile,
      'justify-center ': $q.platform.is.mobile,
    }"
  >
    <q-skeleton
      class="absolute-top"
      width="100%"
      height="100%"
      animation="blink"
    />
    <div class="q-ma-lg">
      <q-skeleton class="q-ma-lg" type="QAvatar" size="10em" />
      <q-skeleton type="text" width="100%" />
      <q-skeleton type="text" width="50%" />
    </div>
    <div class="full-width row justify-center">
      <q-skeleton width="100px" height="150px" />
      <q-skeleton class="q-ma-lg" width="100px" height="150px" />
      <q-skeleton width="100px" height="150px" />
    </div>
  </div>

  <div v-else-if="ecomm" class="bg-white self-center row items-center">
    <q-img v-if="$q.platform.is.desktop" :src="ecomm.df_desktop_photo" />
    <q-img v-else :src="ecomm.df_mobile_photo" />
  </div>
  <router-link v-else :to="{ name: 'me.store' }">
    <div class="bg-white self-center row items-center">
      <q-img :src="storeNotFound" v-if="$q.platform.is.desktop" />
      <q-img :src="storeNotFoundMobile" v-else /></div
  ></router-link>
</template>

<script>
import { createNamespacedHelpers } from "vuex-composition-helpers";
import { defineComponent, ref } from "vue";

const { useGetters, useActions } = createNamespacedHelpers("home");
const UseAssents = createNamespacedHelpers("assents");

export default defineComponent({
  setup() {
    const in_request = ref(false),
      { fetchEcomm } = useActions(["fetchEcomm"]),
      { ecomm } = useGetters({ ecomm: "getEcomm" }),
      { storeNotFound, storeNotFoundMobile } = UseAssents.useGetters([
        "storeNotFound",
        "storeNotFoundMobile",
      ]);

    fetchEcomm().finally(() => (in_request.value = false));

    return {
      ecomm,
      in_request,
      storeNotFound,
      storeNotFoundMobile,
    };
  },
});
</script>

<style lang="scss">
.mobile {
  .my-store-skeleton {
    zoom: 0.8;
  }
}
</style>
