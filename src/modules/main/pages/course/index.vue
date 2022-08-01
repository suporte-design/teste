<template>
  <div class="content-custom-course" v-if="course">
    <div class="row no-wrap">
      <course-control class="full-width" :sections="course.sections" />
      <course-content class="full-width" />
      <finish-message />
    </div>
  </div>
</template>
<script>
import CourseControl from "@/modules/main/pages/course/components/courseControl";
import CourseContent from "@/modules/main/pages/course/components/courseContent";
import {useRoute} from "vue-router";
import {ref} from "vue";
import {createNamespacedHelpers} from "vuex-composition-helpers";
import FinishMessage from "@/modules/main/pages/course/components/finishMessage";
const {useActions} = createNamespacedHelpers('course')
export default {
  components: {FinishMessage, CourseContent, CourseControl},
  setup(){
    const route = useRoute(),
          course = ref(null),
        {fetchCourseItems} = useActions(['fetchCourseItems'])

    function initCourse(){
      fetchCourseItems({
        enroll_id: route.params.id
      }).then( (data) => {
        course.value = data
      })
    }

    initCourse()

    return {
      course
    }
  }
}
</script>
<style lang="scss">
.content-custom-course{
  margin: -25px -20px;
}
</style>