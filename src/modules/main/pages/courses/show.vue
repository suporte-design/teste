<template>
  <div class="q-pa-md q-gutter-sm">
    <q-breadcrumbs>
      <q-breadcrumbs-el icon="home" to="/" />
      <q-breadcrumbs-el
        label="Cursos"
        icon="collections_bookmark"
        :to="{ name: 'courses' }"
      />
    </q-breadcrumbs>
  </div>
  <div class="course-desc-content" v-if="course">
    <div
      class="row wrap-reverse default-card-border default-rounded bg-white q-pa-lg"
    >
      <div class="col-lg-8 col-md-8 col-sm-8 col-xs-12">
        <h5 class="text-weight-bold text-blue-grey-9 q-mb-md">
          {{ course.name }}
        </h5>
        <q-rating size="sm" color="orange-11" readonly model-value="5" />
        <p
          class="text-blue-grey-9 q-mb-md q-mt-lg"
          v-html="course.subtitle"
        ></p>
        <div class="row q-mb-md">
          <q-btn
            unelevated
            rounded
            class="q-mr-sm"
            color="orange-3"
            size=".8em"
            :label="course.category.category"
          />
        </div>
      </div>
      <div class="col-lg-4 col-md-4 col-sm-4 col-xs-12 self-center">
        <q-img
          class="default-rounded"
          :src="imageThumb"
          @error="imageFetchFailed = true"
          :ratio="16 / 9"
        />
      </div>
    </div>
    <div class="row q-mt-lg wrap-reverse">
      <div
        :class="{
          'q-mt-lg': wrappedLayout,
          'col-12': wrappedLayout,
          'col-8': !wrappedLayout,
        }"
      >
        <div
          class="default-card-border default-rounded bg-white q-pa-lg q-mb-md"
          v-if="what_will_learn.length"
        >
          <p class="text-weight-bold text-uppercase text-blue-grey-9">
            O que você vai aprender
          </p>
          <content-control>
            <div class="row">
              <div
                class="row no-wrap text-grey-7 q-mt-md col-sm-6 col-xs-12"
                v-for="(r, key) in what_will_learn"
                :key="`what_will_learn-${key}`"
              >
                <q-icon class="col-1 self-center" name="check" size="1.5em" />
                <div class="col-11">{{ r }}</div>
              </div>
            </div>
          </content-control>
        </div>
        <div
          class="default-card-border default-rounded bg-white q-pa-lg q-mb-lg"
          v-if="course.summary"
        >
          <p class="text-weight-bold text-uppercase text-blue-grey-9 q-mb-md">
            Descritivo do curso
          </p>
          <content-control>
            <div v-html="course.summary"></div>
          </content-control>
        </div>
        <div
          class="default-card-border default-rounded bg-white q-pa-lg q-mb-md"
          v-if="requisites.length"
        >
          <p class="text-weight-bold text-uppercase text-blue-grey-9">
            Pré-requisitos
          </p>
          <content-control>
            <div class="row">
              <div
                class="row no-wrap text-grey-7 q-mt-md col-sm-6 col-xs-12"
                v-for="(r, key) in requisites"
                :key="`requisites-${key}`"
              >
                <q-icon class="col-1 self-center" name="check" size="1.5em" />
                <div class="col-11">{{ r }}</div>
              </div>
            </div>
          </content-control>
        </div>
        <div
          class="default-card-border default-rounded bg-white q-pa-lg q-mb-md"
          v-if="course.related_courses.length"
        >
          <p class="text-weight-bold text-uppercase text-blue-grey-9">
            Cursos Relacionados
          </p>
          <div class="row q-pt-lg q-col-gutter-xs full-width justify-start">
            <div
              class="course-display"
              v-for="related in course.related_courses"
              :key="`related-${related.id}`"
            >
              <course-item
                class="no-shadow"
                :course="related"
                :key="`course-related-item-${related.id}`"
                :style="{ maxWidth: '200px' }"
              />
            </div>
          </div>
        </div>
        <div
          class="default-card-border default-rounded bg-white q-pa-lg q-mb-md"
          v-if="course.creators.length"
        >
          <p class="text-weight-bold text-uppercase text-blue-grey-9">
            Autores deste curso
          </p>
          <div
            class="row"
            v-for="creator in course.creators"
            :key="`creator-${creator.id}`"
          >
            <div class="row col-12">
              <div class="col-md-2 col-xs-12">
                <q-img
                  :src="creator.image"
                  style="height: 140px; max-width: 150px"
                >
                  <template v-slot:error>
                    <q-img
                      :src="ImgNotFound"
                      style="height: 140px; max-width: 150px"
                    />
                  </template>
                </q-img>
              </div>
              <q-separator
                color="blue-grey-4"
                inset
                vertical
                class="q-ml-lg q-mr-lg"
              />
              <div class="col-md-8 col-xs-12">
                <p class="text-weight-bold text-blue-grey-8">
                  {{ creator.presentation_name }}
                </p>
                <p class="q-mt-lg text-blue-grey-8" v-html="creator.bio" />
              </div>
            </div>
            <q-separator
              color="blue-grey-1"
              inset
              class="q-mt-lg q-mb-lg full-width"
            />
          </div>
          <div class="column text-left">
            <p class="text-weight-bold text-blue-grey-8">
              Conquiste seus sonhos aqui
            </p>
            <p class="text-blue-grey-8">
              Aprender mantém você na liderança<br />
              Obtenha habilidades sob demanda para impressionar qualquer pessoa
            </p>
          </div>
        </div>
      </div>
      <div :class="{ 'col-12': wrappedLayout, 'col-4': !wrappedLayout }">
        <div
          class="default-card-border full-height default-rounded bg-white q-pa-lg"
          :class="{
            'q-ml-lg': !wrappedLayout,
            'column reverse': wrappedLayout,
          }"
        >
          <q-btn
            class="default-rounded text-weight-regular full-width"
            unelevated
            color="dark"
            @click="confirm = true"
            :label="$t('missions.enroll')"
            :class="{
              'q-mb-lg': !wrappedLayout,
              'q-mt-lg column reverse': wrappedLayout,
            }"
          />
          <div class="column">
            <div
              class="points-to-win full-width row no-wrap text-red"
              v-if="course.points_if_complete"
            >
              <q-icon
                name="monetization_on"
                size="1.5em"
                class="q-pr-lg self-center"
              />
              <span class="text-weight-light"
                >Ganhe até
                <b
                  >{{ parseFloat(course.points_if_complete) }} créditos +
                  variável</b
                >
                ao completar o curso</span
              >
            </div>
            <p class="text-weight-bold q-mt-lg">
              Este treinamento inclui:
            </p>
            <div
              class="row no-wrap text-grey-7 q-mt-md"
              v-show="contentCourse.video"
            >
              <q-icon
                class="col-1 self-center q-mr-lg"
                name="videocam"
                size="1.5em"
              />
              <div class="col-11">Arquivos de vídeo</div>
            </div>
            <div
              class="row no-wrap text-grey-7 q-mt-md"
              v-show="contentCourse.post"
            >
              <q-icon
                class="col-1 self-center q-mr-lg"
                name="sms"
                size="1.5em"
              />
              <div class="col-11">Arquivos para estudos</div>
            </div>
            <div
              class="row no-wrap text-grey-7 q-mt-md"
              v-show="contentCourse.questionnaire"
            >
              <q-icon
                class="col-1 self-center q-mr-lg"
                name="playlist_add"
                size="1.5em"
              />
              <div class="col-11">Questionário de conteúdo</div>
            </div>
            <div class="row no-wrap text-grey-7 q-mt-md">
              <q-icon
                class="col-1 self-center q-mr-lg"
                name="school"
                size="1.5em"
              />
              <div class="col-11">Possui certificado</div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <q-dialog v-model="confirm" persistent>
      <q-card>
        <q-card-section class="row items-center">
          <q-avatar icon="school" color="dark" text-color="white" />
          <span class="q-ml-sm">Você está liberando esse curso</span>
          <div class="column">
            <p class="q-mt-lg text-weight-bold text-blue-grey-9 q-mb-md">
              {{ course.name }}
            </p>
            <p
              class="q-mt-lg text-weight-bold text-blue-grey-9 q-mb-md"
              v-if="course.points_to_enroll"
            >
              Serão cobrados o valor de
              {{ course.points_to_enroll }} créditos da sua conta,
            </p>
            <p class="q-mt-lg text-weight-bold text-blue-grey-9 q-mb-md" v-else>
              Nenhum crédito será cobrado da sua conta
            </p>
            <p class="q-mt-lg text-weight-bold text-blue-grey-9 q-mb-md">
              Confirme para continuar
            </p>
          </div>
        </q-card-section>

        <q-card-actions align="right">
          <q-btn flat   :label="$t('global.cancel')" color="dark" v-close-popup />
          <q-btn
            flat
            label="Confirmar"
            color="dark"
            @click="enrollCourse"
            v-close-popup
          />
        </q-card-actions>
      </q-card>
    </q-dialog>
  </div>
</template>

<script>
import CourseItem from "@/modules/main/pages/courses/components/CourseItem";
import ContentControl from "@/modules/main/components/contentControl";
import { notifyError, notifySuccess } from "@/shared/helpers/notify";
import { createNamespacedHelpers } from "vuex-composition-helpers";
import { isJson } from "@/shared/helpers/stringManipulations";
import { useRoute, useRouter } from "vue-router";
import { filter, isArray } from "lodash";
import { computed, ref } from "vue";
import { Platform } from "quasar";

const { useActions } = createNamespacedHelpers("courses");
const UseAssents = createNamespacedHelpers("assents");

export default {
  name: "show",

  components: { CourseItem, ContentControl },

  setup() {
    const wrappedLayout = ref(
        Platform.is.mobile || document.body.getBoundingClientRect().width < 800
      ),
      route = useRoute(),
      router = useRouter();

    const { fetchCourseBySlug, actionToEnrollCourse } = useActions([
        "fetchCourseBySlug",
        "actionToEnrollCourse",
      ]),
      course = ref(null),
      in_request = ref(false),
      imageFetchFailed = ref(false),
      confirm = ref(false);

    const { ImgNotFound } = UseAssents.useGetters(["ImgNotFound"]);

    const imageThumb = computed(() => {
      if (imageFetchFailed.value || course.value === null) {
        return ImgNotFound;
      } else if (isJson(course.value.images_videos)) {
        return JSON.parse(course.value.images_videos).capa_medium;
      } else {
        return course.value.images_videos;
      }
    });

    const what_will_learn = computed(() => {
      if (course.value === null) {
        return [];
      } else if (isJson(course.value.what_will_learn)) {
        return JSON.parse(course.value.what_will_learn);
      } else if (isArray(course.value.what_will_learn)) {
        return course.value.what_will_learn;
      } else {
        return course.value.what_will_learn;
      }
    });

    const requisites = computed(() => {
      if (course.value === null) {
        return [];
      } else if (isJson(course.value.skills_required)) {
        return JSON.parse(course.value.skills_required);
      } else if (isArray(course.value.skills_required)) {
        return course.value.skills_required;
      } else {
        return course.value.skills_required;
      }
    });

    const contentCourse = computed(() => {
      if (course.value === null) {
        return {
          video: false,
          post: false,
          questionnaire: false,
        };
      } else {
        return {
          video:
            filter(course.value.contents, (c) => {
              return c.contentable_type.toLowerCase().match("video") !== null;
            }).length > 0,
          post:
            filter(course.value.contents, (c) => {
              return c.contentable_type.toLowerCase().match("text") !== null;
            }).length > 0,
          questionnaire:
            filter(course.value.contents, (c) => {
              return (
                c.contentable_type.toLowerCase().match("questionary") !== null
              );
            }).length > 0,
        };
      }
    });

    const fetchCourse = () => {
      in_request.value = true;
      fetchCourseBySlug({
        slug: route.params.slug,
      })
        .then((c) => {
          course.value = c;
        })
        .finally(() => {
          in_request.value = false;
        });
    };

    fetchCourse();

    const enrollCourse = () => {
      actionToEnrollCourse({ id: course.value.id })
        .then((enroll) => {
          notifySuccess();
          router.push({ name: "course", params: { id: enroll.id } });
        })
        .catch(({ errors }) => {
          notifyError();
          if (errors) {
            Object.values(errors).forEach(notifyError);
          }
        });
    };

    return {
      expand_description: ref(false),
      course,
      wrappedLayout,
      confirm,
      what_will_learn,
      requisites,
      contentCourse,
      enrollCourse,
      ImgNotFound,
      imageThumb,
    };
  },
};
</script>

<style lang="scss">
.course-desc-content {
  .win-points {
    font-size: 0.9em;
  }
}
</style>
