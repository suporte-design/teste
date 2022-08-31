<template>
  <div
    class="row q-pt-lg q-col-gutter-xs courses-wrapper"
    :class="{
      'justify-start': $q.platform.is.mobile,
      'justify-start': !$q.platform.is.mobile,
    }"
  >
    <div
      class="course-display"
      v-for="course in courses"
      :key="`xs-${course.id}`"
    >
      <course-item :course="course" :key="`courses-item-${course.id}`" />
    </div>
    <no-content v-if="courses.length === 0 && !in_request" />
  </div>
  <div class="q-pa-lg flex flex-center">
    <pagination
      :disabled="in_request"
      :resource="pagination"
      :repository="fetchCoursesAction"
    />
  </div>
</template>
<script>
import { createNamespacedHelpers } from "vuex-composition-helpers";
import CourseItem from "@/modules/main/pages/courses/components/CourseItem";
import Pagination from "@/modules/main/components/pagination";
import NoContent from "@/modules/main/pages/courses/components/no-content";
const { useGetters, useActions } = createNamespacedHelpers("courses");
export default {
  components: { NoContent, Pagination, CourseItem },
  setup() {
    const { fetchCoursesAction } = useActions(["fetchCoursesAction"]),
      { courses, in_request, pagination } = useGetters({
        courses: "getCourses",
        in_request: "getInRequest",
        pagination: "getPaginationResource",
      });

    fetchCoursesAction();

    return {
      courses,
      in_request,
      pagination,
      fetchCoursesAction,
    };
  },
};
</script>
<style lang="scss">
.courses-wrapper {
  max-width: 1320px;
  margin: 0 auto;
}

.course-display {
  width: 100%;
  max-width: 300px;
  height: 400px;
  margin: 10px 15px;
}
.mobile {
  .course-display {
    max-width: fit-content;
    margin: 0;
    .course-display {
      width: 100%;
      height: 400px;
      margin: 5px 0;
    }
  }
}
</style>
