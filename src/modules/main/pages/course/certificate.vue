<template>
  <div class="row" v-if="certificate">
    <div class="col-xs-12 col-sm-8">
      <div class="default-card-border overflow-hidden">
        <q-img
          style="border: 1px solid rgb(189 189 189)"
          :src="certificate.certificate_Url.jpg"
        />
      </div>
    </div>
    <div class="col-xs-12 col-sm-4">
      <div
        class="q-mt-none self-baseline default-rounded"
        :class="{
          'q-mt-lg': $q.platform.is.mobile,
          'q-ml-lg': !$q.platform.is.mobile,
        }"
      >
        <h6 class="q-ma-none full-width">Destinatário do certificado:</h6>
        <div class="row q-mt-lg no-wrap">
          <q-avatar>
            <img :src="certificate.Data.photo_url" />
          </q-avatar>
          <p
            class="text-weight-medium self-center q-mt-none q-mb-none q-ml-sm"
            :style="{ fontSize: '1.3em' }"
          >
            {{ certificate.Data.nome }}
          </p>
        </div>
        <div class="row q-mt-lg no-wrap">
          <h6 class="q-ma-none full-width">Sobre o curso:</h6>
        </div>
        <course-item
          class="q-mt-lg c-course-item"
          :course="certificate.Data"
          :pdf="certificate.certificate_Url.pdf"
        />
      </div>
    </div>
  </div>
</template>

<script>
import CourseItem from "@/modules/main/pages/course/components/CourseItem";
import { createNamespacedHelpers } from "vuex-composition-helpers";
import { useRoute } from "vue-router";
import { ref } from "vue";

const { useActions } = createNamespacedHelpers("course");

export default {
  name: "certificate",

  components: { CourseItem },

  setup() {
    const route = useRoute(),
      certificate = ref(null),
      { fetchCertificate } = useActions(["fetchCertificate"]);

    const initCourse = () => {
      fetchCertificate({
        slug: route.params.slug,
      }).then((data) => {
        certificate.value = data;
      });
    };

    initCourse();

    return {
      certificate,
    };
  },
};
</script>

<style lang="scss">
.c-course-item {
  .q-img {
    max-width: 185px;
  }
  p {
    font-size: 1.5em !important;
  }
}
.mobile {
  .c-course-item {
    .q-img {
      width: 100px;
    }
  }
}
</style>
