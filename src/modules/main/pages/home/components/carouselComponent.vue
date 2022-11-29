<template>
     <pre>

     </pre>
     {{$t('image_links.s3_with_param', {value:getBanner.value || ""})}}

  <div class="q-mt-md">
    <q-carousel animated v-model="slide" arrows navigation infinite autoplay>
      <q-carousel-slide
        :name="1"
        img-src="https://www.marisa.com.br/medias/sys_master/images/images/h1e/haf/14196982448158/20221122-HOMEPAGE-BANNERPRINCIPAL-DESKTOP-BLACK-FRIDAY.jpg"
      />
      <q-carousel-slide
        :name="2"
        img-src="https://www.marisa.com.br/medias/sys_master/images/images/hb6/h2c/14192450961438/20221122-HOMEPAGE-BANNERPRINCIPAL-DESKTOP-LINGERIE.jpg"
      />
      <q-carousel-slide
        :name="3"
        img-src="https://www.marisa.com.br/medias/sys_master/images/images/h5c/hf8/14192450568222/20221122-HOMEPAGE-BANNERPRINCIPAL-DESKTOP-BLUSAS.jpg"
      />
      <q-carousel-slide
        :name="4"
        img-src="https://www.marisa.com.br/medias/sys_master/images/images/hd4/h5b/14187805999134/20221122-HOMEPAGE-BANNERPRINCIPAL-DESKTOP-RASTEIRAS.jpg"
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
    const $q = useQuasar();

    const { fetchBanner } = useActions(["fetchBanner"]),
      { getBanner } = useGetters({
        getBanner: "getBanner",
      });

    onMounted(() => {
      fetchBanner({
        target: $q.platform.is.mobile
          ? "partner_store_mobile_default"
          : "dashboard_slider_main_desktop",
      });
    });

    return {
      slide: ref(1),
      getBanner,
    };
  },
});
</script>
