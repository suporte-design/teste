<template>
  <div class="row">
    <div class="col-xs-12 col-sm-8">
      <div class="default-card-border overflow-hidden">
        <q-img src="https://udemy-certificate.s3.amazonaws.com/image/UC-6c9611d9-ad63-4765-8533-e415b201ddb7.jpg?v=1624328776000" />
      </div>
    </div>
    <div class="col-xs-12 col-sm-4">
      <div class="q-mt-none self-baseline default-rounded" :class="{'q-mt-lg': $q.platform.is.mobile,
      'q-ml-lg': !$q.platform.is.mobile}">
        <h6 class="q-ma-none full-width">Destinatario do certificado: </h6>
        <div class="row q-mt-lg no-wrap">
          <q-avatar>
            <img src="https://cdn.quasar.dev/img/avatar.png">
          </q-avatar>
          <p class="text-weight-medium self-center q-mt-none q-mb-none q-ml-sm"
             :style="{fontSize: '1.3em'}">Alex Teixeira da silva</p>
        </div>
        <div class="row q-mt-lg no-wrap">
          <h6 class="q-ma-none full-width">Sobre o curso: </h6>
        </div>
        <course-item class="q-mt-lg" :course='
        {
          id:12,
          company_id:10755,
          owner:null,
          category_id:2,
          certificates_template_id:null,
          slug:"VUE_3",
          name:"Curso Vue  + Pinia",
          subtitle:null,
          description:"Nesse curso você irá aprender sobre Vue3 e Pinia",
          summary:null,
          points_to_enroll:"10.00",
          points_if_complete:"100.00",
          discount:null,
          duration:"20",
          images_videos:"https://flipnet-assets.s3.sa-east-1.amazonaws.com/rewards/public/10755/VUE_3/VUE_3",
          what_will_learn:"null",
          skills_required:"null",
          status:"Published",
          created_at:"2022-07-27T18:41:56.000000Z",
          updated_at:"2022-07-28T12:56:48.000000Z",
          deleted_at:null,

        }' />
      </div>
    </div>
  </div>
</template>
<script>
import CourseItem from "@/modules/main/pages/course/components/CourseItem";
import {createNamespacedHelpers} from "vuex-composition-helpers";
import {useRoute} from "vue-router";
import {ref} from "vue";
const {useActions} = createNamespacedHelpers('course')
export default {
  components: {CourseItem},
  setup(){
    const route = useRoute(),
        certificate = ref(null),
        {fetchCertificate} = useActions(['fetchCertificate'])

    function initCourse(){
      fetchCertificate({
        enroll_id: route.params.id
      }).then( (data) => {
        certificate.value = data
      })
    }

    initCourse()

    return {
      certificate
    }
  }
}
</script>