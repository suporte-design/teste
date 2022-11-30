<template>
  <div class="q-mt-md " v-if="getBanner.length">
    <q-carousel
      animated
      v-model="slide"
      :arrows="getBanner.length > 1"
      :navigation="getBanner.length > 1"
      infinite
      autoplay
    >
      <q-img
        v-for="(item, i) in getBanner"
        :key="i"
        :name="i + 1"
        :src="item.value"
        @click="windowOpen(item)"
      />
    </q-carousel>
  </div>
</template>

<script>
import { defineComponent, ref, onMounted } from "vue";
import { createNamespacedHelpers } from "vuex-composition-helpers";
import { useQuasar } from "quasar";

const { useGetters, useActions } = createNamespacedHelpers("home");

export default defineComponent({
  name: "carouselComponent",
  setup() {
    const $q = useQuasar(),
      windowOpen = (item) =>
        window.open(item.link_to_open, item.link_to_open_target),
      { fetchBanner } = useActions(["fetchBanner"]),
      { getBanner } = useGetters({
        getBanner: "getBanner",
      });

    onMounted(() => {
      fetchBanner({
        target: $q.platform.is.mobile
          ? "dashboard_slider_main_mobile"
          : "dashboard_slider_main_desktop",
      });
    });

    return {
      windowOpen,
      slide: ref(1),
      getBanner,
    };
  },
});
</script>
