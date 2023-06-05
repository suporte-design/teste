<template>
  <me-store-skeleton v-if="in_request" />
  <div v-else-if="getDashImage.length" class="bg-white full-height">
    <q-carousel
      animated
      infinite
      autoplay
      v-model="slide"
      style="cursor: pointer"
      :arrows="getDashImage.length > 1"
      :navigation="getDashImage.length > 1"
    >
      <q-carousel-slide
        :key="i"
        :name="i + 1"
        :img-src="item.value"
        v-for="(item, i) in getDashImage"
        @click="windowOpen(item)"
      />
    </q-carousel>
  </div>
  <router-link v-else :to="{ name: 'me.store' }">
    <div class="bg-white self-center row items-center full-height">
      <q-img
        :src="$q.screen.width > 900 ? storeNotFound : storeNotFoundMobile"
      />
    </div>
  </router-link>
</template>

<script>
import meStoreSkeleton from "../skeleton/myStoreSkeleton.vue";
import { createNamespacedHelpers } from "vuex-composition-helpers";
import { defineComponent, onMounted, ref } from "vue";
import { useQuasar } from "quasar";

const { useGetters, useActions } = createNamespacedHelpers("home"),
  UseAssents = createNamespacedHelpers("assents");

export default defineComponent({
  name: "myStore",

  components: {
    meStoreSkeleton,
  },

  setup() {
    const in_request = ref(false),
      $q = useQuasar();

    const { fetchDashImage } = useActions(["fetchDashImage"]),
      { getDashImage } = useGetters(["getDashImage"]),
      { storeNotFound, storeNotFoundMobile } = UseAssents.useGetters([
        "storeNotFound",
        "storeNotFoundMobile",
      ]);

    const windowOpen = (item) => {
      if (item.link_to_open_target)
        window.open(item.link_to_open, item.link_to_open_target);
      return;
    };

    onMounted(() => {
      in_request.value = true;
      fetchDashImage({
        target: $q.platform.is.mobile
          ? "dashboard_image_center_mobile"
          : "dashboard_image_center",
      }).finally(() => (in_request.value = false));
    });

    return {
      slide: ref(1),
      getDashImage,
      in_request,
      storeNotFound,
      storeNotFoundMobile,
      windowOpen,
    };
  },
});
</script>
