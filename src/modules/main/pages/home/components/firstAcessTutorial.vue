<template>
  <q-dialog persistent v-model="carousel" content-class="no-scrollbar">
    <q-carousel
      dots
      arrows
      navigation
      swipeable
      v-model="slide"
      control-color="black"
      transition-next="slide-left"
      transition-prev="slide-right"
      :style="
        $q.screen.gt.sm ? 'carousel-container-md' : 'carousel-container-sm'
      "
      class="bg-white shadow-1 rounded-borders q-pa-none q-ma-none"
    >
      <template v-for="(item, i) in checklists" :key="i">
        <q-carousel-slide
          :name="item.sequence"
          class="q-pa-none q-ma-none"
          v-if="item.text_html == null"
        >
          <q-img
            class="check-image"
            :src="
              $q.screen.width < 800
                ? item.mobile_banner_url
                : item.desktop_banner_url
            "
            @click="openVideo(item)"
            alt="Banner informativo sobre a plataforma Flip.net"
          />
        </q-carousel-slide>
        <q-carousel-slide :name="item.sequence" v-if="item.text_html">
          <div v-html="item.text_html" />
        </q-carousel-slide>
      </template>
      <template v-slot:control>
        <q-carousel-control
          :offset="[13, 10]"
          position="bottom-right"
          class="text-white rounded-borders"
        >
          <q-btn
            color="black"
            v-close-popup
            icon="check_circle"
            @click="checkedOnClick"
            label="Concluir Tutorial"
            v-if="checklists.length == slide"
          />
        </q-carousel-control>
      </template>
    </q-carousel>
  </q-dialog>
</template>

<script>
import { createNamespacedHelpers } from "vuex-composition-helpers";
import { defineComponent, ref, onMounted } from "vue";
import { notifyError } from "@/shared/helpers/notify";

const componentsNamespace = createNamespacedHelpers("components");

export default defineComponent({
  name: "firstAcessTutorial",

  setup() {
    const carousel = ref(false),
      onRequest = ref(false),
      seamless = ref(false);

    const {
      fetchChecklistsAction,
      checkUpChecklistAction,
      undoChecklistAction,
    } = componentsNamespace.useActions({
      fetchChecklistsAction: "fetchChecklistsAction",
      checkUpChecklistAction: "checkUpChecklistAction",
      undoChecklistAction: "undoChecklistAction",
    });

    const { checklists } = componentsNamespace.useGetters({
      checklists: "getChecklists",
    });

    const checkedOnClick = () => {
      onRequest.value = true;

      checklists.value.forEach((ck) => {
        ck.checked = true;

        let action = ck.checked
          ? checkUpChecklistAction(ck)
          : undoChecklistAction(ck);

        action
          .catch(() => notifyError())
          .finally(() => (onRequest.value = false));
      });
    };

    const verifyChecklist = () => {
      checklists.value.forEach((ck) => {
        if (ck.checked == false) carousel.value = true;
      });
    };

    const openVideo = (item) => window.open(item.video_url, "_blank");

    onMounted(
      async () => await fetchChecklistsAction().then(() => verifyChecklist())
    );

    return {
      checklists,
      onRequest,
      seamless,
      carousel,
      slide: ref(1),
      card: ref(false),
      sliders: ref(false),
      openVideo,
      checkedOnClick,
      verifyChecklist,
    };
  },
});
</script>

<style scoped lang="scss">
.check-image {
  cursor: pointer;
  min-width: 1000px;
  max-height: 500px;
  object-fit: cover;
  object-position: 50% 50%;
}

.carousel-container-md {
  min-width: 1000px;
}

.carousel-container-sm {
  min-width: 100%;
}

.carousel-container-md,
.carousel-container-sm {
  max-height: 500px;
  min-height: 500px;
}
</style>
