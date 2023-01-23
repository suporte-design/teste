<template>
  <div :class="$q.platform.is.desktop ? 'q-ml-lg q-mr-md' : ''">
    <div
      class="card-title q-mb-xs q-mt-md text-weight-bolder text-uppercase text-justify"
      :class="$q.platform.is.desktop ? '' : 'q-mt-lg text-h6'"
      v-html="mission.title"
    />
    <div class="row q-mb-md card-data">
      <div class="col-12 col-md-12 q-mt-md">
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
      </div>
      <div class="col-12 col-md-6 q-mt-md" v-if="verifyPeriod(mission)">
        <span>
          <q-icon name="event" />
          {{ getEventPeriod(mission) }}
        </span>
      </div>
      <div class="col-12 col-md-6 q-mt-md" v-if="mission.requirements.length">
        <span>
          <q-icon name="hourglass_empty" />
          {{
            $t(
              mission.requirements.length
                ? "missions.has_requirements"
                : "missions.hasnt_requirements"
            )
          }}
        </span>
      </div>
      <div class="col-12 col-md-6 q-mt-md" v-if="mission.level">
        <span>
          <q-icon name="insights" />
          {{ $t(mission.level.level) }}
        </span>
      </div>

      <div class="col-12 col-md-6 q-mt-md" v-if="mission.rewards.length">
        <a
          href="#"
          class="text-primary text-weight-bolder"
          @click.prevent="rewardModal = true"
          style="text-decoration: none;"
        >
          <span
            class="card-data"
            :class="$route.name == 'missions' ? '' : 'link-public'"
            ><q-icon name="redeem" /> {{ $t("missions.show_rewards") }}</span
          ></a
        >
      </div>
    </div>
  </div>

  <rewards-component
    v-if="mission.rewards.length"
    v-model="rewardModal"
    :rewards="mission.rewards"
  />
</template>

<script>
import RewardsComponent from "./internal-components/RewardsComponent.vue";
import { useI18n } from "vue-i18n";
import moment from "moment";
import { ref } from "vue";

export default {
  name: "BasicInfoComponent",

  components: {
    RewardsComponent,
  },

  props: {
    mission: {
      type: Object,
      required: true,
    },
  },

  setup() {
    const { t } = useI18n(),
      rewardModal = ref(false);

    const verifyPeriod = (mission) => mission.time_in_days || mission.start_at,
      getEventPeriod = (mission) =>
        mission.time_in_days
          ? t("missions.time_in_days", { value: mission.time_in_days })
          : t("missions.period", {
              d1: moment(mission.start_at).format("DD/MM/YY"),
              d2: moment(mission.end_at).format("DD/MM/YY"),
            });

    return {
      rewardModal,
      verifyPeriod,
      getEventPeriod,
    };
  },
};
</script>

<style scoped lang="scss">
.card-title {
  font-size: 14pt;
}
.card-data {
  font-size: 12pt;
}

.link-public {
  color: #44cfcb;
}

.label-color {
  color: #ff56a1;
}

@media screen and (max-width: 1600px) {
  .card-title {
    font-size: 13pt;
  }
  .card-targets {
    width: 25px;
    height: 25px;
  }
  .card-data {
    font-size: 10pt;
  }
}

@media screen and (max-width: 1368px) {
  .card-title {
    font-size: 12pt;
  }
  .card-data {
    font-size: 10pt;
  }
}

.mobile {
  .card-title {
    font-size: 15pt;
  }
  .card-data {
    font-size: 10pt;
  }
}
</style>
