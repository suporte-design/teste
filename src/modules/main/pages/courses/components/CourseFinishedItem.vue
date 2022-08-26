<template>
  <div
    class="course default-shadow default-card-border bg-white q-pa-lg default-rounded"
  >
    <q-item
      class="title"
      :to="{ name: 'course', params: { id: course.enroll_id } }"
      >{{ course.name }}</q-item
    >
    <q-img
      :src="imageThumb"
      position="cover"
      :style="{ maxHeight: '120px', height: '100%' }"
      @error="imageFetchFailed = true"
    />
    <q-linear-progress size="xl" :value="100" color="green" rounded />
    <div class="code">COD: {{ course.slug }}</div>
    <q-btn
      class="q-ma-sm default-rounded text-weight-regular full-width"
      unelevated
      color="dark"
      :to="{ name: 'course.certificate', params: { slug: course.enroll_slug } }"
      label="Obter Certificado"
    />
  </div>
</template>
<script>
import { ref, computed } from "vue";
import { isJson } from "@/shared/helpers/stringManipulations";
import { createNamespacedHelpers } from "vuex-composition-helpers";
const UseAssents = createNamespacedHelpers("assents");

export default {
  props: {
    course: {
      type: Object,
      required: true,
    },
  },
  setup(props) {
    const pointToEnroll = ref(parseFloat(props.course.points_to_enroll)),
      imageFetchFailed = ref(false);

    const { ImgNotFound } = UseAssents.useGetters(["ImgNotFound"]);

    const imageThumb = computed(() => {
      if (imageFetchFailed.value) {
        return ImgNotFound;
      } else if (isJson(props.course.images_videos)) {
        return JSON.parse(props.course.images_videos).capa_medium;
      } else {
        return props.course.images_videos;
      }
    });

    return {
      pointToEnroll,
      imageThumb,
      imageFetchFailed,
    };
  },
};
</script>
