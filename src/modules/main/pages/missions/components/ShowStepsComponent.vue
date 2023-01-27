<template>
  <q-dialog transition-show="slide-up" transition-hide="slide-down" persistent>
    <q-card class="form">
      <div class="q-pa-xs">
        <q-card-section class="row items-center q-pb-lg">
          <div
            style="font-size: 14pt"
            class="text-uppercase text-grey-8 q-mt-sm"
            v-html="$t('missions.my_progress')"
          />
          <q-space />
          <q-btn icon="close" color="red" flat round dense v-close-popup />
        </q-card-section>

        <q-separator class="q-mr-md q-ml-md" />

        <q-card-section class="q-pt-none q-mt-md bg-grey-2 q-ma-md q-pa-md">
          <div class="q-pa-sm">
            <span
              ><q-icon name="info" size="20px" class="q-mr-sm" />
              {{ $t("missions.progress_message") }}</span
            >
          </div>
          <q-linear-progress size="30px" :value="progress" color="green">
            <div class="absolute-full flex flex-center">
              <q-badge
                color="white"
                text-color="black"
                :label="progressLabel"
              />
            </div>
          </q-linear-progress>
        </q-card-section>

        <q-card-section class="q-pt-none">
          <q-list>
            <q-expansion-item
              :key="i"
              :expand="true"
              expand-separator
              switch-toggle-side
              v-for="(d, i) in data"
              :icon="
                current == d.id
                  ? 'sentiment_satisfied'
                  : current > d.id || current < d.id
                  ? 'done'
                  : 'pending'
              "
              :default-opened="current == d.id"
              :label="$t('missions.step', { value: d.sequence })"
            >
              <div>
                <div
                  class="q-pa-md bg-grey-4 text-justify q-mr-md q-ml-md"
                  style="border-radius: 5px"
                >
                  <div
                    class="q-ma-sm bg-white q-pa-md default-rounded full-height"
                  >
                    <span v-html="d.todo" />
                  </div>
                  <div class="row q-mb-md" style="margin-top: -20px;">
                    <div
                      class="col-md-4 q-mt-md"
                      v-for="(t, i) in d.targets"
                      :key="i"
                    >
                      <div
                        class="q-ma-sm  bg-white q-pa-md default-rounded full-height"
                      >
                        <span class="text-weight-bold"
                          ><q-icon :name="getTargetIcon(t.target)" />
                          {{ t.target }}
                        </span>
                        <div class="q-mt-sm">
                          <span v-html="t.pivot.description" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <q-timeline
                  class="q-pa-md"
                  color="secondary"
                  v-if="d.content.length"
                >
                  <uploaded-content-component
                    :content="c"
                    :index="i"
                    :key="i"
                    v-for="(c, i) in d.content"
                  />
                  <q-timeline-entry color="grey" v-if="d.content.length" />
                </q-timeline>

                <div
                  style="border-radius: 5px"
                  class="q-pb-xl q-pt-xl q-ma-md text-center bg-grey-3 text-uppercase text-weight-light"
                  v-if="!d.content.length"
                  v-html="$t('missions.no_contents')"
                />
              </div>
            </q-expansion-item>
          </q-list>
        </q-card-section>
      </div>
    </q-card>
  </q-dialog>
</template>

<script>
import UploadedContentComponent from "./UploadedContentComponent.vue";
import { useI18n } from "vue-i18n";

export default {
  name: "ShowStepsComponent",

  components: {
    UploadedContentComponent,
  },

  props: {
    data: {
      type: Array,
      required: true,
    },
    progress: {
      type: Number,
      required: true,
    },
    progressLabel: {
      type: String,
      required: true,
    },
    current: {
      type: Number,
      required: true,
    },
  },

  setup() {
    const { t } = useI18n();

    const getIcon = (id, current) => {
      if (!current || id > current) return "more_horiz";
      else if (id == current) return "account_circle";
      else if (id < current) return "done";
    };

    const getTargetIcon = (target) => {
      return target == t("missions.targets.flip")
        ? "fas fa-globe"
        : target == t("missions.targets.social")
        ? `fab fa-google-${target.toLowerCase()}`
        : `fab fa-${target.toLowerCase()}`;
    };

    return { getIcon, getTargetIcon };
  },
};
</script>

<style lang="scss" scoped>
.form {
  width: 1500px;
  max-width: 80vw;
  height: 90vh;
}
.mobile {
  .form {
    min-width: 98vw;
  }
}
</style>
