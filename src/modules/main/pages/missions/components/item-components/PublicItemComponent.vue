<template>
  <div
    class="q-ma-sm default-shadow default-card-border  q-pa-md default-rounded"
    :class="tab == 'finished' ? 'bg-grey-3' : 'bg-white'"
  >
    <div class="row">
      <q-space />
      <q-img
        class="q-mb-sm"
        style="width: 80px;"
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
      <div class="col-12 col-md-4 ">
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
              v-html="$t('missions.description')"
            />
          </div>
          <q-space />
          <div>
            <q-img
              class="q-mt-md"
              style="width: 70px;"
              v-if="$q.platform.is.desktop"
              :src="mission.partner.logo_foto_link"
            />
          </div>
        </div>
        <div
          class="text-justify card-data"
          :class="$q.platform.is.desktop ? 'q-mt-md' : ''"
        >
          <span v-if="mission.short_description">
            <q-item-label class="card-data" lines="3">
              <span v-html="mission.short_description" />
            </q-item-label>
            <a
              href="#"
              target="_blank"
              class="text-weight-bolder link-color"
              v-if="mission.short_description.length > 200"
              @click.prevent="
                redirect(
                  tab == 'notEnrolled' ? mission.slug : mission.mission.slug
                )
              "
              >{{ $t("missions.show_more") }}
            </a>
          </span>
          <div
            v-else
            class="card-data"
            v-html="$t('missions.not_description')"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { createNamespacedHelpers } from "vuex-composition-helpers";
import BasicInfoComponent from "../BasicInfoComponent.vue";
import { getDescription } from "../../helpers/script_helpers";
import { useRoute, useRouter } from "vue-router";
import { LocalStorage } from "quasar";
import { ref } from "vue";

const useAssents = createNamespacedHelpers("assents");

//  { useActions } = createNamespacedHelpers("missions");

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
    const router = useRouter(),
      route = useRoute(),
      rewardModal = ref(false);

    const { ImgNotFound } = useAssents.useGetters(["ImgNotFound"]),
      //{ fetchShowPublic } = useActions(["fetchShowPublic"]),
      // eslint-disable-next-line vue/no-setup-props-destructure
      { asset } = props.mission;

    const getImage = () => (asset ? asset.url : ImgNotFound);

    const redirect = (slug) => {
      LocalStorage.set("returnPublic", route.params.slugCompany);
      router.push({ name: "public.missions-show", params: { slug } });
      /*
      fetchShowPublic({ slug }).then(() =>
        router.push({ name: "public.missions-show", params: { slug } })
      );
      */
    };

    return {
      rewardModal,
      getImage,
      redirect,
      getDescription,
    };
  },
};
</script>

<style scoped lang="scss">
@import "src/styles/app.scss";

.card-title {
  font-size: $cardTitle;
}

.separator {
  border-left: 1px solid #ccc;
  padding-left: 20px;
}

.card-data {
  font-size: $cardData;
}

.link-color {
  color: $greenColorSite;
  text-decoration: none;
}

@media screen and (max-width: 1600px) {
  .card-title {
    font-size: $cardTitle1600;
  }
  .card-targets {
    width: 25px;
    height: 25px;
  }
  .card-data {
    font-size: $cardData1600;
  }
}

@media screen and (max-width: 1368px) {
  .card-title {
    font-size: $cardTitle1368;
  }
  .card-data {
    font-size: $cardData1368;
  }
}

.mobile {
  .card-title {
    font-size: $cardTitleMob;
  }
  .card-data {
    font-size: $cardDataMob;
  }
}
</style>
