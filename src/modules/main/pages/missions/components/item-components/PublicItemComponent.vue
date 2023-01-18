<template>
  <div
    class="q-ma-sm default-shadow default-card-border  q-pa-md default-rounded"
    :class="tab == 'finished' ? 'bg-grey-3' : 'bg-white'"
  >
    <div class="row">
      <q-space />
      <q-img
        class="q-mb-sm"
        style="width: 90px;"
        v-if="$q.platform.is.mobile"
        :src="mission.partner.logo_foto_link"
      />
    </div>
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
            :label="$t('missions.show_more_mission')"
            @click.prevent="redirect(mission.slug)"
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
        <div class="row">
          <div class="col-md-3">
            <div
              :class="$q.platform.is.mobile ? 'q-mt-md' : ''"
              class="card-title q-mb-xs q-mt-md text-weight-bolder text-uppercase text-justify"
              v-html="$t('missions.briefing')"
            />
          </div>
          <q-space />
          <div>
            <q-img
              class="q-mt-sm"
              style="width: 90px;"
              v-if="$q.platform.is.desktop"
              :src="mission.partner.logo_foto_link"
            />
          </div>
        </div>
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
                class="text-weight-bolder"
                style="text-decoration: none; color: #44CFCB;"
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
</template>

<script>
import { createNamespacedHelpers } from "vuex-composition-helpers";
import BasicInfoComponent from "../BasicInfoComponent.vue";
import { useRouter } from "vue-router";
import { useQuasar } from "quasar";
import { ref } from "vue";

const useAssents = createNamespacedHelpers("assents"),
  { useActions } = createNamespacedHelpers("missions");

export default {
  name: "PublicItemComponent",

  components: {
    BasicInfoComponent,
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
      router = useRouter(),
      rewardModal = ref(false);

    const { ImgNotFound } = useAssents.useGetters(["ImgNotFound"]),
      { fetchShowPublic } = useActions(["fetchShowPublic"]),
      // eslint-disable-next-line vue/no-setup-props-destructure
      { asset } = props.mission;

    const getImage = () => (asset ? asset.url : ImgNotFound),
      getBriefing = (briefing) =>
        briefing.substring(0, $q.screen.width < 1600 ? 250 : 420) + "...";

    const redirect = (slug) =>
      fetchShowPublic({ slug }).then(() =>
        router.push({ name: "public.missions-show", params: { slug } })
      );

    return {
      rewardModal,
      getImage,
      redirect,
      getBriefing,
    };
  },
};
</script>

<style scoped lang="scss">
.card-title {
  font-size: 15pt;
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

.card-title {
  font-size: 15pt;
}
.card-data {
  font-size: 12pt;
}

@media screen and (max-width: 1600px) {
  .card-title {
    font-size: 15pt;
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
