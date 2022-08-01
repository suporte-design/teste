<template>
  <div class="c-section-content row no-wrap cursor-pointer" @click="onCourseClick">
    <div class="check self-baseline q-mr-sm">
      <q-checkbox dense color="black" :model-value="finished" disable />
    </div>
    <div class="column full-width">
      <p>{{content.title}}</p>
      <div class="row justify-between">
        <span>
          <q-icon :name="iconName" size="1.5em" />
          <strong>{{ content.duration }} min</strong>
        </span>
        <q-icon name="download" size="1.5em" />
      </div>
    </div>
  </div>
</template>
<script>
import {ref} from "vue";
import {createNamespacedHelpers} from "vuex-composition-helpers";
import {contentHasFinished} from "@/modules/main/pages/course/store/helpers";
const {useActions} = createNamespacedHelpers('course')
export default {
  props: {
    content: {
      type: Object,
      required: true
    }
  },
  setup (props) {

    let isFinished = contentHasFinished(props.content)
    const {setOpenedCourse} = useActions(['setOpenedCourse'])

    function onCourseClick() {
      setOpenedCourse(props.content)
    }

    const iconName = ref(null),
        finished = ref(isFinished )

    if(props.content.contentable_type.toLowerCase().match('questionary')){
      iconName.value = 'playlist_add'
    } else if(props.content.contentable_type.toLowerCase().match('text')){
      iconName.value = 'local_library'
    } else {
      iconName.value = 'play_arrow'
    }


    return {
      iconName,
      finished,
      onCourseClick

    }
  }
}
</script>
