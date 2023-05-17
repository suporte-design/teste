<template>
  <div class="q-mt-md " v-if="getBanner.length">
    <q-carousel
      style="cursor:pointer"
      animated
      v-model="slide"
      :arrows="getBanner.length > 1"
      :navigation="getBanner.length > 1"
      infinite
      autoplay
    >
      <q-img
        :key="i"
        :name="i + 1"
        :src="item.value"
        @click="windowOpen(item)"
        v-for="(item, i) in getBanner"
      />
    </q-carousel>
  </div>
  {{ getBanner }}
</template>

<script>
import { createNamespacedHelpers } from "vuex-composition-helpers";
import { defineComponent, ref, onMounted } from "vue";
import { useQuasar } from "quasar";

const homeNamespaced = createNamespacedHelpers("home"),
  authNamespaced = createNamespacedHelpers("auth");

export default defineComponent({
  name: "carouselComponent",

  setup() {
    const $q = useQuasar(),
      { userSlug } = authNamespaced.useGetters({
        userSlug: "userSlug",
      }),
      { fetchBanner } = homeNamespaced.useActions(["fetchBanner"]),
      { getBanner } = homeNamespaced.useGetters({
        getBanner: "getBanner",
      });

    const windowOpen = (item) =>
      window.open(
        item.link_to_open.replace(/{slug_parceiro}/g, userSlug.value),
        item.link_to_open_target
      );

    onMounted(() => {
      fetchBanner({
        target: $q.platform.is.mobile
          ? "dashboard_slider_main_mobile"
          : "dashboard_slider_main_desktop",
      });
    });

    return {
      getBanner,
      slide: ref(1),
      windowOpen,
    };
  },
});
</script>
