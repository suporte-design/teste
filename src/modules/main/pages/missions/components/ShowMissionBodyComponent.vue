<template>
  <div
    :class="{
      'q-mt-lg': wrappedLayout,
      'col-12': wrappedLayout,
      'col-md-8': !wrappedLayout,
    }"
  >
    <div
      class="default-card-border full-height default-rounded bg-white q-pa-lg"
      :class="$q.platform.is.desktop ? 'q-mr-md' : ''"
    >
      <div class="text-h6 text-uppercase" v-html="$t('missions.briefing')" />
      <div
        class="text-justify q-mt-md"
        v-html="mission.briefing"
        v-if="mission.briefing && mission.briefing.length"
      />
      <div
        v-else
        class="text-center q-mt-sm text-weight-light text-h6 bg-grey-3 q-pa-xl default-rounded"
        v-html="$t('missions.hasnt_briefing')"
      />

      <div v-if="mission.rewards.length" class="q-mt-lg">
        <div class="text-h6 text-uppercase" v-html="$t('missions.reward')" />
        <div class="q-pa-sm q-mt-sm bg-grey-3 default-rounded">
          <div class="row">
            <div
              class="col-12"
              :class="$q.screen.width > 1368 ? 'col-md-3' : 'col-md-4'"
              v-for="(reward, i) in mission.rewards"
              :key="i"
            >
              <reward-card-component :reward="reward" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  <div :class="{ 'col-12': wrappedLayout, 'col-md-4': !wrappedLayout }">
    <div
      class="default-card-border full-height default-rounded bg-white q-pa-lg"
    >
      <template v-if="$route.name !== 'view-finished'">
        <q-btn
          v-if="$route.name == 'public.missions-show'"
          unelevated
          color="dark"
          @click="wantEnrollFn()"
          :label="$t('missions.wanna_enroll')"
          :class="{
            'q-mb-lg': !wrappedLayout,
          }"
          class="default-rounded text-weight-bolder full-width q-pa-md"
          style="font-size: 14pt;"
        />
        <q-btn
          v-else
          unelevated
          color="dark"
          @click="enrollFn()"
          :label="
            $t(
              mission.participants.length
                ? 'missions.cant_enroll'
                : 'missions.enroll'
            )
          "
          :disable="mission.participants.length ? true : false"
          :class="{
            'q-mb-lg': !wrappedLayout,
          }"
          class="default-rounded text-weight-bolder full-width q-pa-md"
          style="font-size: 14pt;"
        />

        <div
          class="text-red-8 text-center"
          :class="{
            'q-mt-md': wrappedLayout,
          }"
        >
          <span style="font-size: 12pt;">
            <q-icon name="monetization_on" class="label-color" />
            <span
              class="label-color"
              v-if="mission.rewards.length && mission.credits_if_complete"
              v-html="
                $t('missions.credit_if_complete_with_reward', {
                  value: mission.credits_if_complete,
                })
              "
            />
            <span
              class="label-color"
              v-else-if="!mission.rewards.length && mission.credits_if_complete"
              v-html="
                $t('missions.credit_if_complete_show', {
                  value: mission.credits_if_complete,
                })
              "
            />
            <span
              v-else
              class="label-color"
              v-html="$t('missions.credit_if_complete_only_reward')"
            />
          </span>
        </div>
      </template>
      <div
        :class="$route.name !== 'view-finished' ? 'q-mt-lg' : ''"
        v-if="mission.start_at"
      >
        <div
          class="text-h6 text-uppercase"
          v-html="$t('missions.period_label')"
        />
        <div class="q-mt-sm">
          <q-icon name="event" style="font-size: 14pt;" />
          <span
            v-html="
              $t('missions.requirement', {
                value: getEventPeriod(),
              })
            "
          />
        </div>
      </div>
      <div class="q-mt-lg">
        <div
          class="text-h6 text-uppercase"
          v-html="$t('missions.requirements')"
        />
        <div v-if="mission.requirements.length">
          <div
            class="q-mt-sm"
            v-for="(req, i) in mission.requirements"
            :key="i"
          >
            <q-icon name="done" class="icon" />
            <span
              v-html="
                req.value && req.helper
                  ? $t('missions.requirement', {
                      value: getRequirement(req.helper, req.value),
                    })
                  : req.description
              "
            />
          </div>
        </div>
        <div v-else>
          <div class="q-mt-sm">
            <span>
              <q-icon name="info" class="icon" />
              <span v-html="$t('missions.hasnt_requirements')" />
            </span>
          </div>
        </div>
      </div>
      <div class="q-mt-lg">
        <div class="text-h6 text-uppercase" v-html="$t('missions.behaviors')" />
        <div v-if="mission.behaviors.length">
          <div class="q-mt-sm" v-for="(b, i) in mission.behaviors" :key="i">
            <span>
              <q-icon name="psychology" class="icon" />
              <span v-html="b.requirement" />
            </span>
          </div>
        </div>
        <div v-else>
          <div class="q-mt-sm">
            <span>
              <q-icon name="info" class="icon" />
              <span v-html="$t('missions.hasnt_behaviors')" />
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import RewardCardComponent from "./internal-components/RewardCardComponent.vue";
import { useI18n } from "vue-i18n";
import { Platform } from "quasar";
import moment from "moment";
import { ref } from "vue";

export default {
  name: "ShowMissionBodyComponent",

  components: {
    RewardCardComponent,
  },

  props: {
    mission: {
      type: Object,
      required: true,
    },
  },

  emits: ["enroll", "wantEnroll"],

  setup(props, { emit }) {
    const { t } = useI18n(),
      getRequirement = (helper, value) => helper.replace("{value}", value),
      enrollFn = () => emit("enroll"),
      wrappedLayout = ref(
        Platform.is.mobile || document.body.getBoundingClientRect().width < 800
      ),
      wantEnrollFn = () => emit("wantEnroll");

    const getEventPeriod = () =>
      props.mission.time_in_days
        ? t("missions.time_in_days", {
            value: props.mission.time_in_days,
          })
        : t("missions.period", {
            d1: moment(props.mission.start_at).format("DD/MM/YYYY"),
            d2: moment(props.mission.end_at).format("DD/MM/YYYY"),
          });

    return {
      wrappedLayout,
      enrollFn,
      wantEnrollFn,
      getRequirement,
      getEventPeriod,
    };
  },
};
</script>

<style scoped lang="scss">
.icon {
  font-size: 14pt;
  margin-right: 5px;
}
.label-color {
  color: #ff56a1;
}
</style>
