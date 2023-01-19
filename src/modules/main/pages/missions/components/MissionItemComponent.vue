<template>
  <div
    class="q-ma-sm default-shadow default-card-border bg-white q-pa-md default-rounded"
  >
    <div class="row">
      <div class="col-12 col-md-2">
        <q-img :src="getImage()" position="cover" :ratio="16 / 9" />
        <q-card-action class="row">
          <q-btn
            dense
            unelevated
            color="dark"
            icon="visibility"
            v-if="tab !== 'inProgress'"
            :label="$t('missions.show_more_mission')"
            @click.prevent="
              redirect(
                tab == 'notEnrolled' ? mission.slug : mission.mission.slug
              )
            "
            :class="$q.platform.is.mobile ? 'q-mt-sm' : ''"
            class="default-rounded text-white full-width q-mt-sm"
          />

          <q-btn
            dense
            unelevated
            color="blue-8"
            v-if="tab == 'finished'"
            icon="switch_access_shortcut"
            :label="$t('missions.details')"
            @click="getDetails(mission.mission.slug, mission.partner_id)"
            :class="$q.platform.is.mobile ? 'q-mt-sm' : ''"
            class="default-rounded text-white full-width q-mt-sm"
          />
        </q-card-action>
      </div>
      <div class="col-12 col-md-4">
        <basic-info-component
          :mission="tab == 'notEnrolled' ? mission : mission.mission"
          v-if="tab !== 'inProgress'"
        />
        <manage-component :data="mission" v-if="tab == 'inProgress'" />
      </div>
      <div
        class="col-12 col-md-6"
        :class="$q.platform.is.desktop ? 'separator' : ''"
      >
        <div
          style="font-size: 15pt;"
          class="card-title q-mb-xs q-mt-md text-weight-bolder text-uppercase text-justify"
          v-html="$t('missions.description')"
        />
        <div
          class="text-justify"
          :class="$q.platform.is.desktop ? 'q-mt-md' : ''"
        >
          <span
            :class="$q.screen.width > 1368 ? 'font-size-1' : 'font-size-2'"
            v-if="
              tab == 'notEnrolled'
                ? mission.short_description
                : mission.mission.short_description
            "
          >
            <span
              v-html="
                getBriefing(
                  tab == 'notEnrolled'
                    ? mission.short_description
                    : mission.mission.short_description
                )
              "
            />
            <a
              href="#"
              target="_blank"
              class="text-primary text-weight-bolder"
              style="text-decoration: none"
              @click.prevent="
                redirect(
                  tab == 'notEnrolled' ? mission.slug : mission.mission.slug
                )
              "
              >{{ $t("missions.show_more") }}</a
            >
          </span>
          <div v-else v-html="$t('missions.not_description')" />
        </div>

        <!--
        <div class="q-gutter-md q-mt-md">
          <q-icon
            :key="i"
            size="30px"
            :name="network.icon"
            v-for="(network, i) in filterNetworks(networks)"
          />
        </div>
      --></div>
    </div>
  </div>
  <finished-details-component
    v-model="finishedModal"
    :finished_details="getFinishedDetails[0]"
  />
</template>

<script>
import FinishedDetailsComponent from "./internal-components/FinishedDetailsComponent.vue";
import { createNamespacedHelpers } from "vuex-composition-helpers";
import BasicInfoComponent from "./BasicInfoComponent.vue";
import ManageComponent from "./ManageComponent.vue";
import { useRouter } from "vue-router";
import { useQuasar } from "quasar";
import { ref } from "vue";
// import { useI18n } from "vue-i18n";

const useAssents = createNamespacedHelpers("assents"),
  useMissions = createNamespacedHelpers("missions");

export default {
  name: "MissionItemComponent",

  components: {
    FinishedDetailsComponent,
    BasicInfoComponent,
    ManageComponent,
  },

  props: {
    tab: {
      type: String,
      required: true,
    },
    mission: {
      type: Object,
      required: true,
    },
  },

  setup(props) {
    const router = useRouter(),
      //   networks = ref([]),
      $q = useQuasar(),
      //  { t } = useI18n(),
      finishedModal = ref(false);

    const { fetchShowMission, fetchFinishedDetails } = useMissions.useActions([
        "fetchShowMission",
        "fetchFinishedDetails",
      ]),
      { getFinishedDetails } = useMissions.useGetters(["getFinishedDetails"]),
      { ImgNotFound } = useAssents.useGetters(["ImgNotFound"]),
      // eslint-disable-next-line vue/no-setup-props-destructure
      { asset, mission } = props.mission;

    const getImage = () =>
        props.tab == "notEnrolled"
          ? asset
            ? asset.url
            : ImgNotFound
          : mission.asset
          ? mission.asset.url
          : ImgNotFound,
      getBriefing = (briefing) =>
        briefing.substring(0, $q.screen.width < 1600 ? 380 : 480) + "...",
      redirect = (slug) =>
        fetchShowMission({ slug }).then(() => {
          router.push({
            name: props.tab == "notEnrolled" ? "view-mission" : "view-finished",
            params: { slug },
          });
        }),
      getDetails = async (slug, id) => {
        await fetchFinishedDetails({ slug, id });
        finishedModal.value = true;
      };

    /*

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

   

     const generateNetworks = (includes) =>
        includes
          .filter((i) => i.target_name !== t("missions.targets.flip"))
          .map((i) => ({
            icon:
              i.target_name == t("missions.targets.social")
                ? "fas fa-globe"
                : `fab fa-${i.target_name.toLowerCase()}`,
          }));

    networks.value = generateNetworks(
      props.tab == "notEnrolled"
        ? props.mission.mission_include
        : props.mission.mission.mission_include
    );
    */

    return {
      // networks,
      finishedModal,
      getFinishedDetails,
      redirect,
      getImage,
      getDetails,
      getBriefing,
      // filterNetworks,
    };
  },
};
</script>

<style scoped lang="scss">
.card-title {
  font-size: 14pt;
}
.card-targets {
  width: 30px;
  height: 30px;
}
.card-data {
  font-size: 13pt;
}
.separator {
  border-left: 1px solid #ccc;
  padding-left: 20px;
}
.font-size-1 {
  font-size: 11pt;
}
.font-size-2 {
  font-size: 10pt;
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
