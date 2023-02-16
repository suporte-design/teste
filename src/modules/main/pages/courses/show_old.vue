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
      <div class="col-lg-8 col-md-8 col-xs-12">
        <h5 class="text-weight-bold text-blue-grey-9 q-mb-md">
          {{ course.name }}
        </h5>
        <div class="row q-mb-md">
          <q-btn
            outline
            rounded
            class="q-mr-sm"
            color="dark"
            size=".8em"
            :label="course.category.category"
          />
        </div>
        <p class="text-blue-grey-9 q-mb-md" v-html="course.subtitle"></p>
        <div class="row q-mb-md">
          <q-btn
            round
            flat
            color="blue-grey-9"
            icon="fab fa-youtube"
            size="md"
          />
          <q-btn
            round
            flat
            color="blue-grey-9"
            icon="fab fa-tiktok"
            size="md"
          />
          <q-btn round flat color="blue-grey-9" icon="fab fa-vimeo" size="md" />
          <q-btn
            round
            flat
            color="blue-grey-9"
            icon="fab fa-instagram"
            size="md"
          />
        </div>
      </div>
      <div class="col-lg-4 col-md-4 col-xs-12 self-center">
        <q-img
          class="default-rounded"
          :src="imageThumb"
          @error="imageFetchFailed = true"
          :ratio="16 / 9"
        />
      </div>
    </div>
    <div class="row q-mt-lg">
      <div
        class="col-lg-8 col-md-8 col-sm-12 col-xs-12 default-card-border default-rounded bg-white q-pa-lg"
      >
        <p class="text-weight-bold text-uppercase text-blue-grey-9 q-mb-md">
          Descritivo da misssão
        </p>
        <div
          class="content-description overflow-hidden"
          :style="{ height: expand_description ? 'auto' : '300px' }"
          v-html="course.summary"
        ></div>
        <div class="full-width text-center" v-if="!expand_description">
          <q-btn
            flat
            :ripple="false"
            @click="expand_description = true"
            color="primary"
            :label="$t('global.show_more')"
          />
        </div>
      </div>
      <div class="col-lg-4 col-md-4 col-sm-12 col-xs-12 self-stretch">
        <div
          class="default-card-border full-height default-rounded bg-white q-pa-lg"
          :class="{
            'q-ml-lg': !$q.platform.is.mobile,
            'q-mt-lg column reverse': $q.platform.is.mobile,
          }"
        >
          <q-btn
            class="default-rounded text-weight-regular full-width"
            unelevated
            color="dark"
            @click="confirm = true"
            label="Liberar curso"
            :class="{
              'q-mb-lg': !$q.platform.is.mobile,
              'q-mt-lg column reverse': $q.platform.is.mobile,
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
                  >{{ parseInt(course.points_if_complete) }} créditos +
                  variável</b
                >
                ao completar o curso</span
              >
            </div>
            <p class="text-weight-bold q-mt-lg">
              Esta missão inclui:
            </p>
            <div class="row no-wrap text-grey-7 q-mt-md">
              <q-icon class="col-1 self-center" name="videocam" size="1.5em" />
              <div class="col-11">
                {{ contentCourse.video }} Video(s) /
                {{ contentCourse.post }} Post(s)
              </div>
            </div>
            <div class="row no-wrap text-grey-7 q-mt-md">
              <q-icon
                class="col-1 self-center"
                name="calendar_today"
                size="1.5em"
              />
              <div class="col-11">1 Video(s) / 4 Post(s)</div>
            </div>
            <p class="text-weight-bold q-mt-lg">
              Pré-requisitos
            </p>
            <div
              class="row no-wrap text-grey-7 q-mt-md"
              v-for="(r, key) in requisites"
              :key="key"
            >
              <q-icon class="col-1 self-center" name="check" size="1.5em" />
              <div class="col-11">{{ r }}</div>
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
              Vão ser consumidos {{ course.points_to_enroll }} créditos da sua
              conta,
            </p>
            <p class="q-mt-lg text-weight-bold text-blue-grey-9 q-mb-md">
              Confirme para continuar
            </p>
          </div>
        </q-card-section>

        <q-card-actions align="right">
          <q-btn flat :label="$t('global.cancel')" color="dark" v-close-popup />
          <q-btn
            flat
            :label="$t('global.confirm')"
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
import { notifyError, notifySuccess } from "@/shared/helpers/notify";
import { createNamespacedHelpers } from "vuex-composition-helpers";
import { isJson } from "@/shared/helpers/stringManipulations";
import { useRoute, useRouter } from "vue-router";
import { filter, isArray } from "lodash";
import { computed, ref } from "vue";

const { useActions } = createNamespacedHelpers("courses");
const UseAssents = createNamespacedHelpers("assents");

export default {
  name: "show_old",

  setup() {
    const route = useRoute(),
      router = useRouter(),
      { fetchCourseBySlug, actionToEnrollCourse } = useActions([
        "fetchCourseBySlug",
        "actionToEnrollCourse",
      ]),
      course = ref(null),
      in_request = ref(false),
      imageFetchFailed = ref(false),
      confirm = ref(false);

    const { ImgNotFound } = UseAssents.useGetters(["ImgNotFound"]),
      imageThumb = computed(() => {
        if (imageFetchFailed.value || course.value === null) {
          return ImgNotFound;
        } else if (isJson(course.value.images_videos)) {
          return JSON.parse(course.value.images_videos).capa_medium;
        } else {
          return course.value.images_videos;
        }
      });

    const requisites = computed(() => {
        if (course.value === null) return [];
        else if (isJson(course.value.skills_required))
          return JSON.parse(course.value.skills_required);
        else if (isArray(course.value.skills_required))
          return course.value.skills_required;
        else return course.value.skills_required;
      }),
      contentCourse = computed(() => {
        if (course.value === null) {
          return {
            video: 0,
            post: 0,
          };
        } else {
          return {
            video: filter(course.value.contents, (c) => {
              return c.contentable_type.toLowerCase().match("video") !== null;
            }).length,
            post: filter(course.value.contents, (c) => {
              return c.contentable_type.toLowerCase().match("text") !== null;
            }).length,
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
          if (errors) Object.values(errors).forEach(notifyError);
        });
    };

    return {
      course,
      confirm,
      imageThumb,
      requisites,
      contentCourse,
      expand_description: ref(false),
      enrollCourse,
    };
  },
};
</script>

<style scoped lang="scss">
.content-description {
  position: relative;
  &:before {
    content: "";
    display: block;
    width: 100%;
    height: 25px;
    background: #ffffffe3;
    position: absolute;
    bottom: 0;
  }
}
</style>
