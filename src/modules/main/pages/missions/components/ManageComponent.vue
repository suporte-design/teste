<template>
  <div class="row" v-if="getCurrentStep().content.length">
    <q-space />
    <q-badge
      rounded
      :color="
        getBadgePaticipantColor(getCurrentStep().content[0].statuses.status)
      "
      class="text-uppercase card-badge"
      :label="getCurrentStep().content[0].statuses.description"
    />
  </div>
  <div class="row" v-else>
    <q-space />
    <q-badge
      rounded
      color="blue"
      class="text-uppercase card-badge"
      :label="$t('missions.no_content_sent')"
    />
  </div>
  <div
    class="card-title q-mb-sm q-mr-sm text-weight-bolder text-uppercase text-justify"
    v-html="
      data.mission.title.length > 35
        ? data.mission.title.slice(0, 35) + '...'
        : data.mission.title
    "
  />
  <div class="card-data">
    <q-linear-progress size="30px" :value="progress" color="green">
      <div class="absolute-full flex flex-center">
        <q-badge color="white" text-color="black" :label="progressLabel" />
      </div>
    </q-linear-progress>
  </div>

  <q-card-actions class="row q-mt-sm q-pb-none">
    <q-space />
    <q-btn
      flat
      icon="menu_open"
      color="black"
      @click="showModal('show')"
      v-if="data.status.status !== 'analyzing'"
    >
      <q-tooltip class="bg-black">{{
        $t("missions.progress_actions.0.label")
      }}</q-tooltip>
    </q-btn>
    <q-btn
      flat
      icon="upload"
      color="primary"
      @click="showModal('upload')"
      v-if="uploadBtn()"
    >
      <q-tooltip class="bg-black">{{
        $t("missions.progress_actions.1.label")
      }}</q-tooltip>
    </q-btn>
  </q-card-actions>

  <show-steps-component
    v-model="stepsModal"
    :progress="progress"
    :data="data.mission.steps"
    :progressLabel="progressLabel"
    :current="data.current_mission_steps"
  />
  <exit-mission-component v-model="exitMission" />
  <upload-component
    v-if="uploadLinks"
    v-model="uploadLinks"
    :step="getCurrentStep()"
    @close="closeModal()"
  />
</template>

<script>
import UploadComponent from "./internal-components/UploadComponent.vue";
import { createNamespacedHelpers } from "vuex-composition-helpers";
import ExitMissionComponent from "./ExitMissionComponent.vue";
import ShowStepsComponent from "./ShowStepsComponent.vue";
import { computed, ref } from "vue";
import { useI18n } from "vue-i18n";
import moment from "moment";

const { useActions } = createNamespacedHelpers("missions");

export default {
  name: "ManageComponent",

  components: {
    ExitMissionComponent,
    ShowStepsComponent,
    UploadComponent,
  },

  props: {
    data: {
      type: Object,
      required: true,
    },
  },

  emits: ["reload"],

  setup(props, { emit }) {
    const { t } = useI18n(),
      // eslint-disable-next-line vue/no-setup-props-destructure
      {
        status,
        mission,
        total_mission_steps,
        current_mission_steps,
        total_partner_contents,
      } = props.data;

    const { fetchMissions } = useActions(["fetchMissions"]);

    const stepsModal = ref(false),
      exitMission = ref(false),
      uploadLinks = ref(false);

    const getBadgePaticipantColor = (status) => {
      switch (status) {
        case "Content_approved":
          return "green-7";
        case "Content_received":
          return "blue-7";
        case "Content_reproved":
          return "red-9";
        case "Content_to_be_improved":
          return "orange";
      }
    };

    const progress = computed(() =>
        total_partner_contents == 0
          ? 0
          : (total_partner_contents * 100) / (total_mission_steps * 100)
      ),
      showModal = (type) => {
        switch (type) {
          case "show":
            stepsModal.value = true;
            break;
          case "exit":
            exitMission.value = true;
            break;
          case "upload":
            uploadLinks.value = true;
            break;
        }
      };

    const verifyPeriod = (mission) => mission.time_in_days || mission.start_at,
      getEventPeriod = (mission) =>
        mission.time_in_days
          ? t("missions.time_in_days", { value: mission.time_in_days })
          : t("missions.period", {
              d1: moment(mission.start_at).format("DD/MM/YY"),
              d2: moment(mission.end_at).format("DD/MM/YY"),
            });

    const getCurrentStep = () =>
        current_mission_steps
          ? mission.steps.find((e) => e.id == current_mission_steps)
          : mission.steps[0],
      uploadBtn = () => {
        if (status.status == "approved") {
          let cs = getCurrentStep();
          if (Object.keys(cs).length)
            return cs.content.length &&
              (cs.content[0].status == "Content_received" ||
                cs.content[0].status == "Content_approved")
              ? false
              : true;
          return true;
        } else return false;
      };

    return {
      progress,
      stepsModal,
      uploadLinks,
      exitMission,
      showModal,
      uploadBtn,
      verifyPeriod,
      getEventPeriod,
      getCurrentStep,
      getBadgePaticipantColor,
      progressLabel: computed(() => (progress.value * 100).toFixed(0) + "%"),
      closeModal: async () => {
        emit("reload", false);
        uploadLinks.value = false;
        await fetchMissions().then(() => emit("reload", true));
      },
    };
  },
};
</script>

<style scoped lang="scss">
.card-badge {
  top: 0;
  right: 1px;
  padding: 15px;
  transform: translateY(-50%);
}
.card-title {
  font-size: 12pt;
}
.card-targets {
  width: 30px;
  height: 30px;
}
.card-data {
  font-size: 13pt;
}

@media screen and (max-width: 1600px) {
  .card-title {
    font-size: 12pt;
  }
  .card-targets {
    width: 25px;
    height: 25px;
  }
  .card-hashtags {
    font-size: 9pt;
  }
  .card-data {
    font-size: 10pt;
  }
}

@media screen and (max-width: 1368px) {
  .card-title {
    font-size: 10pt;
  }
  .card-targets {
    width: 25px;
    height: 25px;
  }
  .card-hashtags {
    font-size: 8pt;
  }
  .card-data {
    font-size: 9pt;
  }
}

.mobile {
  .card-title {
    font-size: 10pt;
  }
  .card-data {
    font-size: 11pt;
  }
}
</style>
