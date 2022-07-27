<template>
  <div class="course default-shadow default-card-border bg-white q-pa-lg default-rounded">
    <div class="title">{{course.name}}</div>
    <div class="win-points q-mb-sm">
      <q-icon size="1.5em" name="monetization_on" />
      <span v-if="course.points_if_complete">
        Ganhe
        <strong>{{parseInt(course.points_if_complete)}} de pontos</strong>
      </span>
    </div>
    <q-img :src="imageThumb" position="cover" :style="{maxHeight: '120px', height: '100%'}" @error="imageFetchFailed = true" />
    <div class="description" v-html="course.subtitle || 'Sem subtitulo'" />
    <div class="q-gutter-y-md column">
      <q-rating
          model-value="5"
          readonly
          size="1em"
          color="#edac2a"
          icon="star_border"
          icon-selected="star"
      />
    </div>
    <div class="code">
      COD: {{ course.slug }}
    </div>
    <q-btn
        class="q-ma-sm default-rounded text-weight-regular full-width"
        unelevated
        color="dark"
        :to="{ name: 'courses.desc', params: {slug: course.slug} }"
        :label="pointToEnroll > 0 ? pointToEnroll + ' Créditos':'Gratuito'"
    />
  </div>
</template>
<script>

import {ref, computed} from "vue";
import {isJson} from "@/shared/helpers/stringManipulations";
import {createNamespacedHelpers} from "vuex-composition-helpers";
const UseAssents = createNamespacedHelpers('assents')

export default {
  props: {
    course: {
      type: Object,
      required: true
    }
  },
  setup (props) {
    const pointToEnroll = ref(parseInt(props.course.points_to_enroll)),
        imageFetchFailed = ref(false)

    const { ImgNotFound } = UseAssents.useGetters(["ImgNotFound"]);

    const imageThumb = computed( () => {
      if(imageFetchFailed.value) {
        return ImgNotFound
      } else if(isJson(props.course.images_videos)){
        return JSON.parse(props.course.images_videos).capa_medium
      } else {
        return props.course.images_videos
      }
    })

    return {
      pointToEnroll,
      imageThumb,
      imageFetchFailed
    }
  }
}
</script>
<style lang="scss">
.course{
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  .q-rating__icon{
    text-shadow: none !important;
  }
  .title{
    text-align: center;
  }
  .win-points{
    color: #ff5768;
    text-align: center;
    i{
      margin-right: 10px;
    }
  }
  .img-content{
    width: 100%;
    overflow: hidden;
  }
  .description{
    margin-top: 10px;
    margin-bottom: 8px;
    font-size: 12px;
    font-weight: 400;
    text-align: justify;

  }
  .code{
    margin-top: 10px;
    font-size: 10px;
  }
}
.mobile{
  .course{
    padding: 15px 10px;
    .title{
      font-size: .9em;
      font-weight: 500;
    }
    .win-points{
      font-size: 0.7em;
    }
    .description{
      font-size: 9px;
    }
  }
}
</style>