<template>
  <div class="row">
    <q-space />
    <q-badge
      rounded
      :color="
        getCurrentStep().content.length
          ? getBadgePaticipantColor(getCurrentStep().content[0].statuses.status)
          : 'grey-7'
      "
      label="Ver Feedback"
      style="cursor: pointer"
      class="text-uppercase card-badge"
      v-if="
        getCurrentStep().content.length
          ? getCurrentStep().content[0].statuses.status ==
            'Content_to_be_improved'
          : false
      "
      @click="showModal('show')"
    />
  </div>
  <q-item-label
    lines="1"
    :class="{
      'q-mt-md':
        getCurrentStep().content.length &&
        getCurrentStep().content[0].statuses.status != 'Content_to_be_improved',
    }"
    class="card-title q-mb-sm text-weight-bolder text-uppercase text-justify"
    >{{ data.mission.title }}</q-item-label
  >
  <div class="card-data">
    <q-linear-progress size="30px" :value="progress / 100" color="green">
      <div class="absolute-full flex flex-center">
        <q-badge color="white" text-color="black" :label="progressLabel" />
      </div>
    </q-linear-progress>
  </div>

  <q-card-actions class="row q-mt-sm q-pa-none">
    <q-badge
      rounded
      color="red-7"
      class="text-uppercase q-pa-sm"
      :label="
        showDeadlineBadge(data.partner_start_current_step, getCurrentStep())
      "
      v-if="getCurrentStep().when_date || getCurrentStep().when_integer"
    />
    <q-space />
    <template v-for="(action, i) in actionsConfig()" :key="i">
      <q-btn
        flat
        :icon="action.icon"
        :color="action.color"
        @click="action.action"
        v-if="action.condition"
      >
        <q-tooltip class="bg-black">{{ $t(action.tooltip) }}</q-tooltip>
      </q-btn>
    </template>
  </q-card-actions>

  <show-steps-component
    v-model="stepsModal"
    :progress="progress / 100"
    :data="data.mission.steps"
    :progressLabel="progressLabel"
    :current="data.current_mission_steps"
    :start_current_step="data.partner_start_current_step"
    @sendContent="closeModalAndSendContent()"
  />
  <exit-mission-component v-model="exitMission" :data="data" />
  <upload-component
    v-if="uploadLinks"
    v-model="uploadLinks"
    :step="getCurrentStep()"
    @close="closeModal()"
    :start_current_step="data.partner_start_current_step"
  />
  <pre>{{ getCurrentStep() }}</pre>
</template>

<script>
import {
  showDeadlineBadge,
  getBadgePaticipantColor,
} from "../helpers/script_helpers";
import ExitMissionComponent from "./internal-components/ExitMissionComponent.vue";
import UploadComponent from "./internal-components/UploadComponent.vue";
import { createNamespacedHelpers } from "vuex-composition-helpers";
import ShowStepsComponent from "./ShowStepsComponent.vue";
import { computed, onMounted, ref } from "vue";
import { useI18n } from "vue-i18n";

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
    const { t } = useI18n();
    // eslint-disable-next-line vue/no-setup-props-destructure
    const {
        status,
        mission,
        total_mission_steps,
        current_mission_steps,
        total_partner_contents,
      } = props.data,
      { fetchMissions } = useActions(["fetchMissions"]);

    const stepsModal = ref(false),
      exitMission = ref(false),
      uploadLinks = ref(false);

    const progress = computed(() =>
        total_partner_contents == 0
          ? 0
          : (total_partner_contents / total_mission_steps) * 100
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

    const getCurrentStep = () =>
      current_mission_steps
        ? mission.steps.find((e) => e.id == current_mission_steps)
        : mission.steps[0];

    const isContentReceivedOrApproved = (currentStep) =>
      currentStep.content[0].status === "Content_received" ||
      currentStep.content[0].status === "Content_approved";

    const uploadBtn = () => {
      const currentStep = getCurrentStep();
      if (status.status !== "approved") return false;
      if (!Object.keys(currentStep).length) return true;
      return (
        !currentStep.content.length || !isContentReceivedOrApproved(currentStep)
      );
    };

    const actionsConfig = () => [
      {
        icon: "menu_open",
        color: "black",
        tooltip: t("missions.progress_actions.progress_tooltip"),
        action: () => showModal("show"),
        condition:
          status.status !== "analyzing" && status.status !== "disapproved",
      },
      {
        icon: "upload",
        color: "primary",
        tooltip: t("missions.progress_actions.content_tooltip"),
        action: () => showModal("upload"),
        condition: uploadBtn(),
      },
      {
        icon: "exit_to_app",
        color: "red",
        tooltip: t("missions.progress_actions.exit_tooltip"),
        action: () => showModal("exit"),
        condition:
          status.status !== "analyzing" && status.status !== "disapproved",
      },
    ];

    const closeModalAndSendContent = () => {
      stepsModal.value = false;
      uploadLinks.value = true;
    };

    onMounted(() => {
      const isShowFeedback = localStorage.getItem("showFeedBack");
      if (isShowFeedback) {
        const { slug } = JSON.parse(isShowFeedback);
        if (slug == mission.slug) showModal("show");
        localStorage.removeItem("showFeedBack");
      }
    });

    return {
      progress,
      stepsModal,
      uploadLinks,
      exitMission,
      showModal,
      uploadBtn,
      actionsConfig,
      getCurrentStep,
      showDeadlineBadge,
      getBadgePaticipantColor,
      closeModalAndSendContent,
      closeModal: async () => {
        emit("reload", false);
        uploadLinks.value = false;
        await fetchMissions().then(() => emit("reload", true));
      },
      progressLabel: computed(() => progress.value.toFixed(0) + "%"),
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
.card-badge:hover {
  opacity: 0.8;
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
