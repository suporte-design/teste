<template>
  <div class="course-desc-content" v-if="mission">
    <div
      class="row wrap-reverse default-card-border default-rounded bg-white q-pa-lg"
    >
      <div class="col-lg-8 col-md-8 col-sm-8 col-xs-12">
        <h5
          class="text-weight-bold text-blue-grey-9 q-mb-md text-uppercase"
          v-html="mission.title"
        />
        <div class="q-gutter-md">
          <q-badge
            rounded
            :key="i"
            color="info"
            :label="hashtag"
            class="q-pa-sm text-weight-bold"
            v-for="(hashtag, i) in JSON.parse(mission.hashtags)"
          />
        </div>
        <p
          :class="$q.platform.is.desktop ? 'q-mr-md' : 'text-justify'"
          class="text-blue-grey-9 q-mb-md q-mt-lg"
          style="font-size: 12pt;"
          v-html="mission.short_description"
        />
        <div class="q-gutter-md q-mt-md">
          <q-icon
            :key="i"
            size="30px"
            :name="network.icon"
            v-for="(network, i) in filterNetworks(networks)"
          />
        </div>
      </div>
      <div class="col-lg-4 col-md-4 col-sm-4 col-xs-12 self-center">
        <q-img
          class="default-rounded"
          :class="$q.platform.is.desktop ? 'q-mr-sm q-ml-sm' : ''"
          :src="getImage(mission.asset)"
          :ratio="16 / 9"
        />
      </div>
    </div>
  </div>
</template>

<script>
import { createNamespacedHelpers } from "vuex-composition-helpers";
import { useI18n } from "vue-i18n";
import moment from "moment";
import { ref } from "vue";

const useAssents = createNamespacedHelpers("assents");

export default {
  name: "ShowMissionHeaderComponent",

  props: {
    mission: {
      type: Object,
      required: true,
    },
  },

  setup(props) {
    const { t } = useI18n(),
      networks = ref([]),
      { ImgNotFound } = useAssents.useGetters(["ImgNotFound"]),
      getImage = (asset) => (asset ? asset.url : ImgNotFound);

    const verifyPeriod = (mission) => mission.time_in_days || mission.start_at,
      getEventPeriod = (mission) =>
        mission.time_in_days
          ? t("missions.time_in_days", { value: mission.time_in_days })
          : t("missions.period", {
              d1: moment(mission.start_at).format("DD/MM/YY"),
              d2: moment(mission.end_at).format("DD/MM/YY"),
            });

    const filterNetworks = (networks) =>
      networks.filter(
        (network, index, self) =>
          index ===
          self.findIndex(
            (t) =>
              t.icon === network.icon &&
              t.icon === network.icon &&
              t.icon === network.icon
          )
      );

    networks.value = props.mission.mission_include
      .filter((i) => i.target_name !== t("missions.targets.flip"))
      .map((i) => ({
        icon:
          i.target_name == t("missions.targets.social")
            ? `fab fa-google-${i.target_name.toLowerCase()}`
            : i.target_name == t("missions.targets.social")
            ? "fas fa-globe"
            : `fab fa-${i.target_name.toLowerCase()}`,
      }));

    return {
      networks,
      getImage,
      verifyPeriod,
      getEventPeriod,
      filterNetworks,
    };
  },
};
</script>
