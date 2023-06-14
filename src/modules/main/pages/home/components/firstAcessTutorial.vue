<template>
  <q-dialog
    v-model="carousel"
    persistent
    style="min-width: 1800px;max-height:1800px;min-height: 500px;"
    content-class="no-scrollbar"
  >
    <q-carousel
      transition-prev="slide-right"
      transition-next="slide-left"
      swipeable
      v-model="slide"
      control-color="black"
      dots
      arrows
      navigation
      style="min-width: 1000px;max-height:500px;min-height: 500px;"
      :style="
        $q.screen.gt.sm
          ? 'min-width: 1000px;max-height:500px;min-height: 500px;'
          : 'min-width: 100%;max-height:500px;min-height: 500px;'
      "
      class="bg-white shadow-1 rounded-borders q-pa-none q-ma-none"
    >
      <template v-for="(item, i) in checklists" :key="i">
        <q-carousel-slide :name="item.sequence" class="q-pa-none q-ma-none" v-if="item.text_html == null">
          <q-img
            
            style="
            cursor: pointer;  
            min-width:1000px;
            max-height: 500px;
            object-fit: cover;
            object-position: 50% 50%;"
            :src="$q.platform.is.mobile ? item.mobile_banner_url : item.desktop_banner_url"
            @click="openVideo(item)"
            alt="Banner informativo sobre a plataforma Flip.net"
          />
          
        </q-carousel-slide>
        <q-carousel-slide :name="item.sequence" v-if="item.text_html">
          <div v-html="item.text_html">          </div>
        </q-carousel-slide>
      </template>
      <template v-slot:control>
        <q-carousel-control
          position="top-right"
          :offset="[13, 10]"
          class="text-white rounded-borders"
          
        >
          <q-btn
            outline
            style="color: black;"
            @click="checkedOnClick"
            v-close-popup
            v-if="checklists.length == slide "
            >Concluir Tutorial</q-btn
          >
        </q-carousel-control>
      </template>
    </q-carousel>
  </q-dialog>
</template>
<script>
import { defineComponent, ref, onMounted } from "vue";
import { notifyError } from "@/shared/helpers/notify";
import { createNamespacedHelpers } from "vuex-composition-helpers";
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
        console.log(ck.checked);
        action
          .catch(() => notifyError())
          .finally(() => {
            onRequest.value = false;
          });
      });
    };

    const verifyChecklist = () => {
      checklists.value.forEach((ck) => {
        console.log(ck.checked);
        if (ck.checked == false) {
          carousel.value = true;
        }
      });
    };

   const openVideo = (item) => {
        window.open(item.video_url, "_blank");
      };

    onMounted(async () => {
      await fetchChecklistsAction().then(() => verifyChecklist());
    });


    return {
      openVideo,
      checklists,
      onRequest,
      seamless,
      carousel,
      card: ref(false),
      sliders: ref(false),
      slide: ref(1),
      checkedOnClick,
      verifyChecklist,
    };
  },
});
</script>
