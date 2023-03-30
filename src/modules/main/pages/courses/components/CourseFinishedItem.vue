<template>
  <div
    class="course default-shadow default-card-border bg-white q-pa-lg default-rounded"
  >
    <q-item
      class="text-center text-weight-bold"
      :to="{ name: 'course', params: { id: course.enroll_id } }"
      >{{ course.name }}</q-item
    >
    <router-link :to="{ name: 'course', params: { id: course.enroll_id } }">
    <q-img
      
      :src="imageThumb"
      position="cover"
      :style="{ maxHeight: '150px', height: '100%' }"
      @error="imageFetchFailed = true"
    /></router-link>
    <q-linear-progress size="xl" :value="100" color="green" rounded />
    <div class="code">
      {{ $t("course.cod", { value: course.slug }) }}
    </div>
    <q-btn
      class="default-rounded text-weight-regular full-width"
      color="dark"
      :to="{ name: 'course.certificate', params: { slug: course.enroll_slug } }"
      :label="$t('course.get_certificate')"
    />
  </div>
</template>

<script>
import { createNamespacedHelpers } from "vuex-composition-helpers";
import { isJson } from "@/shared/helpers/stringManipulations";
import { ref, computed } from "vue";

const UseAssents = createNamespacedHelpers("assents");

export default {
  name: "CourseFinishedItem",

  props: {
    course: {
      type: Object,
      required: true,
    },
  },

  setup(props) {
    const pointToEnroll = ref(parseFloat(props.course.points_to_enroll)),
      imageFetchFailed = ref(false),
      { ImgNotFound } = UseAssents.useGetters(["ImgNotFound"]);

    const imageThumb = computed(() => {
      if (imageFetchFailed.value) return ImgNotFound;
      else if (isJson(props.course.images_videos))
        return JSON.parse(props.course.images_videos).capa_medium;
      else return props.course.images_videos;
    });

    return {
      pointToEnroll,
      imageThumb,
      imageFetchFailed,
    };
  },
};
</script>
