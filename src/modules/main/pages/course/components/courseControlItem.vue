<template>
  <div class="c-section-content row no-wrap cursor-pointer" @click="onCourseClick">
    <div class="check self-baseline q-mr-sm">
      <q-checkbox dense color="black" :model-value="finished" disable />
    </div>
    <div class="column full-width">
      <p>{{content.title}}</p>
      <div class="row justify-between">
        <span class="self-center">
          <q-icon :name="iconName" size="1.5em" />
          <strong>{{ content.duration }} min</strong>
        </span>
        <q-btn-dropdown v-if="content.attachments && content.attachments.length > 0" icon="download" outline unelevated class="no-padding no-margin" flat>
          <q-list>

            <q-item clickable v-close-popup v-for="(att, attIndex) in content.attachments"
                    :key="`attachments-key${attIndex}`" :href="att.url" target="_blank" download>
              <q-item-section>
                <q-item-label >{{ att.name }}</q-item-label>
              </q-item-section>
            </q-item>
          </q-list>
        </q-btn-dropdown>
      </div>
    </div>
  </div>
</template>
<script>
import {ref, watch, nextTick} from "vue";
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

    watch(props.content, () => {
      nextTick( () => {
        finished.value = contentHasFinished(props.content)
      })
    })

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
