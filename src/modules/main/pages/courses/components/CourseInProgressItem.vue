<template>
  <div
    class="course default-shadow default-card-border bg-white q-pa-lg default-rounded"
  >
    <div class="title">{{ course.name }}</div>
    <div class="win-points q-mb-sm" v-if="course.points_if_complete">
      <q-icon size="1.5em" name="monetization_on" />
      <span>
        Ganhe
        <strong>{{ parseFloat(course.points_if_complete) }} créditos</strong>
      </span>
    </div>
    <q-img
      :src="imageThumb"
      position="cover"
      :style="{ maxHeight: '120px', height: '100%' }"
      @error="imageFetchFailed = true"
    />
    <q-linear-progress
      size="xl"
      rounded
      :value="course.progress"
      color="primary"
    />
    <div class="code">
      {{ $t("course.cod", { value: course.slug }) }}
    </div>
    <q-btn
      class="q-ma-sm default-rounded text-weight-regular full-width"
      unelevated
      color="dark"
      :to="{ name: 'course', params: { id: course.enroll_id } }"
      :label="$t('course.continue')"
    />
  </div>
</template>

<script>
import { createNamespacedHelpers } from "vuex-composition-helpers";
import { isJson } from "@/shared/helpers/stringManipulations";
import { ref, computed } from "vue";

const UseAssents = createNamespacedHelpers("assents");

export default {
  name: "CourseInProgressItem",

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
      imageThumb,
      pointToEnroll,
      imageFetchFailed,
    };
  },
};
</script>
