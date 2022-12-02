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

const homeSpace = createNamespacedHelpers("home");
const authSpace = createNamespacedHelpers("auth");

export default defineComponent({
  name: "carouselComponent",
  props: {
    type: String,
  },
  setup() {
    const $q = useQuasar(),     
    {userSlug} = authSpace.useGetters({
        userSlug: "userSlug"}),
      windowOpen = (item) =>
        window.open(item.link_to_open.replace('{slug_parceiro}',userSlug.value)  , item.link_to_open_target),
      { fetchBanner } = homeSpace.useActions(["fetchBanner"]),
      { getBanner } = homeSpace.useGetters({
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
