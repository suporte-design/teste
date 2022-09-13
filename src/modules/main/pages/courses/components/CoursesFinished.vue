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
      <course-finished-item
        :course="course"
        :key="`courses-item-${course.id}`"
      />
    </div>
    <no-content v-if="courses.length === 0 && !in_request" />
  </div>
  <div class="q-pa-lg flex flex-center">
    <pagination
      :disabled="in_request"
      :resource="pagination"
      :repository="fetchCoursesFinishedAction"
    />
  </div>
</template>

<script>
import CourseFinishedItem from "@/modules/main/pages/courses/components/CourseFinishedItem";
import NoContent from "@/modules/main/pages/courses/components/no-content";
import { createNamespacedHelpers } from "vuex-composition-helpers";
import Pagination from "@/modules/main/components/pagination";

const { useGetters, useActions } = createNamespacedHelpers("courses");

export default {
  name: "CoursesFinished",

  components: { NoContent, CourseFinishedItem, Pagination },

  setup() {
    const { fetchCoursesFinishedAction } = useActions([
        "fetchCoursesFinishedAction",
      ]),
      { courses, in_request, pagination } = useGetters({
        courses: "getCoursesFinished",
        in_request: "getInRequest",
        pagination: "getFinishedPaginationResource",
      });

    fetchCoursesFinishedAction();

    return {
      courses,
      in_request,
      pagination,
      fetchCoursesFinishedAction,
    };
  },
};
</script>
