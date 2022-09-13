<template>
  <div
    class="row q-pt-lg q-col-gutter-xs courses-wrapper"
    :class="{
      'justify-center': $q.platform.is.mobile,
      'justify-start': !$q.platform.is.mobile,
    }"
  >
    <div
      class="course-display"
      v-for="course in courses"
      :key="`xs-${course.id}`"
    >
      <course-in-progress-item
        :course="course"
        :key="`courses-item-${course.id}`"
      />
    </div>
    <no-content v-if="courses.length === 0 && !in_request" />
  </div>
</template>

<script>
import CourseInProgressItem from "@/modules/main/pages/courses/components/CourseInProgressItem";
import NoContent from "@/modules/main/pages/courses/components/no-content";
import { createNamespacedHelpers } from "vuex-composition-helpers";

const { useGetters, useActions } = createNamespacedHelpers("courses");

export default {
  name: "CoursesInProgress",

  components: { NoContent, CourseInProgressItem },

  setup() {
    const { fetchCoursesInProgressAction } = useActions([
        "fetchCoursesInProgressAction",
      ]),
      { courses, in_request, pagination } = useGetters({
        courses: "getCoursesInProgress",
        in_request: "getInRequest",
      });

    fetchCoursesInProgressAction();

    return {
      courses,
      in_request,
      pagination,
    };
  },
};
</script>
