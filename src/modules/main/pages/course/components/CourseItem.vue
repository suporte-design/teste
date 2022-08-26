<template>
  <div class="course-certificate">
    <q-img
      class="default-card-border default-shadow"
      :src="imageThumb"
      position="cover"
      :style="{ maxHeight: '200px', height: '100%' }"
      @error="imageFetchFailed = true"
    />
    <p
      class="text-weight-medium text-left full-width self-center q-mt-none q-mb-none q-ml-sm"
      :style="{ fontSize: '1.2em' }"
    >
      {{ course.courseName }}
    </p>
    <div class="q-gutter-y-md q-mt-sm column">
      <q-rating
        model-value="5"
        readonly
        size="1em"
        color="#edac2a"
        icon="star_border"
        icon-selected="star"
      />
    </div>
    <div class="code text-weight-bold text-grey-8">
      Finalizado em: {{ course.finished_at }}
    </div>
    <div>
      <q-btn
        class="q-mt-lg"
        icon="download"
        outline
        color="dark"
        label="Baixar"
        @click="download"
      />
    </div>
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
    pdf: {
      type: String,
      required: true,
    },
  },
  setup(props) {
    const pointToEnroll = ref(parseInt(props.course.points_to_enroll)),
      imageFetchFailed = ref(false);

    const { ImgNotFound } = UseAssents.useGetters(["ImgNotFound"]);

    const imageThumb = computed(() => {
      if (imageFetchFailed.value) {
        return ImgNotFound;
      } else if (isJson(props.course.logo_foto_link)) {
        return JSON.parse(props.course.logo_foto_link).capa_medium;
      } else {
        return props.course.logo_foto_link;
      }
    });

    function downloadURI(dataUrl, filename) {
      // Construct the 'a' element
      var link = document.createElement("a");
      link.download = filename;
      link.target = "_blank";

      // Construct the URI
      link.href = dataUrl;
      document.body.appendChild(link);
      link.click();

      // Cleanup the DOM
      document.body.removeChild(link);
    }

    function download() {
      downloadURI(
        props.pdf,
        "certificado_" +
          props.course.nome.toLowerCase().replaceAll(" ", "_") +
          ".pdf"
      );
    }

    return {
      pointToEnroll,
      imageThumb,
      imageFetchFailed,
      download,
    };
  },
};
</script>
<style lang="scss">
.course-certificate {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  .q-rating__icon {
    text-shadow: none !important;
  }
  .title {
    text-align: left;
  }
  .win-points {
    color: #ff5768;
    text-align: center;
    i {
      margin-right: 10px;
    }
  }
  .img-content {
    width: 100%;
    overflow: hidden;
  }
  .description {
    margin-top: 10px;
    margin-bottom: 8px;
    font-size: 12px;
    font-weight: 400;
    text-align: justify;
  }
  .code {
    margin-top: 10px;
    font-size: 10px;
  }
}
.mobile {
  .course {
    padding: 15px 10px;
    .title {
      font-size: 0.9em;
      font-weight: 500;
    }
    .win-points {
      font-size: 0.7em;
    }
    .description {
      font-size: 9px;
    }
  }
}
</style>
