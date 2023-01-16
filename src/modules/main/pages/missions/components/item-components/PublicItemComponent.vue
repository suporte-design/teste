<template>
  <div
    class="q-ma-sm default-shadow default-card-border  q-pa-md default-rounded"
    :class="tab == 'finished' ? 'bg-grey-3' : 'bg-white'"
  >
    <div class="row">
      <div class="col-12 col-md-3">
        <q-img :src="getImage()" position="cover" :ratio="16 / 9" />
        <q-card-action class="row">
          <q-btn
            dense
            unelevated
            color="dark"
            icon="visibility"
            :disabled="tab == 'finished'"
            :label="$t('missions.show_more')"
            @click.prevent="showModalFn()"
            :class="$q.platform.is.mobile ? 'q-mt-sm' : ''"
            class="default-rounded text-white full-width q-mt-sm"
          />
        </q-card-action>
      </div>
      <div class="col-12 col-md-4">
        <div class="col-12 col-md-4">
          <basic-info-component :mission="mission" />
          <manage-component :data="mission" />
        </div>
      </div>
      <div
        class="col-12 col-md-5"
        :class="$q.platform.is.desktop ? 'separator' : ''"
      >
        <div
          class="card-title q-mb-xs q-mt-md text-weight-bolder text-uppercase text-justify"
          v-html="$t('missions.briefing')"
        />
        <div
          class="text-justify"
          :class="$q.platform.is.desktop ? 'q-mt-md' : ''"
        >
          <span v-if="mission.briefing">
            <span
              :class="$q.screen.width > 1368 ? 'font-size-1' : 'font-size-2'"
            >
              <span
                v-html="
                  getBriefing(
                    tab == 'notEnrolled'
                      ? mission.briefing
                      : mission.mission.briefing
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
                >{{ $t("missions.show_more") }}
              </a></span
            >
          </span>
          <div v-else v-html="$t('missions.not_briefing')" />
        </div>
      </div>
    </div>
  </div>
  <public-alert-component
    v-model="alertModal"
    :slug="mission.slug"
    :company_slug="mission.partner.slug"
    :requirements="mission.requirements"
  />
</template>

<script>
import { createNamespacedHelpers } from "vuex-composition-helpers";
import PublicAlertComponent from "./PublicAlertComponent.vue";
import BasicInfoComponent from "../BasicInfoComponent.vue";
import { useQuasar } from "quasar";
import { ref } from "vue";

const useAssents = createNamespacedHelpers("assents");
export default {
  name: "PublicItemComponent",

  components: {
    BasicInfoComponent,
    PublicAlertComponent,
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
    const $q = useQuasar(),
      alertModal = ref(false),
      rewardModal = ref(false);

    const { ImgNotFound } = useAssents.useGetters(["ImgNotFound"]),
      // eslint-disable-next-line vue/no-setup-props-destructure
      { asset } = props.mission;

    const getImage = () => (asset ? asset.url : ImgNotFound),
      getBriefing = (briefing) =>
        briefing.substring(0, $q.screen.width < 1600 ? 250 : 420) + "...";

    const showModalFn = () => (alertModal.value = true);

    return {
      alertModal,
      rewardModal,
      getImage,
      showModalFn,
      getBriefing,
    };
  },
};
</script>

<style scoped lang="scss">
.card-title {
  font-size: 14pt;
}
.font-size-1 {
  font-size: 11pt;
}
.font-size-2 {
  font-size: 10pt;
}
.separator {
  border-left: 1px solid #ccc;
  padding-left: 20px;
}

@media screen and (max-width: 1600px) {
  .card-title {
    font-size: 12pt;
  }
}

@media screen and (max-width: 1368px) {
  .card-title {
    font-size: 10pt;
  }
}

.mobile {
  .card-title {
    font-size: 14pt;
  }
}
</style>
