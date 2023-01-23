<template>
  <div class="q-ma-sm q-pa-md default-rounded bg-white full-height">
    <div>
      <div class="row">
        <q-badge
          outline
          rounded
          :color="getBadgePaticipantColor(mission.status.status)"
          class="text-uppercase text-weight-bolder  card-badge"
          :label="mission.status.description"
        />
        <div class="col-12 q-mt-sm">
          <q-img :src="getImage()" position="cover" :ratio="16 / 9" />
        </div>
        <div class="col-12 q-mt-sm">
          <basic-info-component
            :mission="mission"
            v-if="tab == 'notEnrolled'"
          />
          <template v-if="tab == 'inProgress'">
            <manage-component
              :data="mission"
              @reload="show_side = $event"
              v-if="show_side"
            />
          </template>
        </div>
        <div class="col-12">
          <q-btn
            unelevated
            color="dark"
            icon="visibility"
            v-if="tab == 'notEnrolled'"
            :label="$t('missions.show_more_mission')"
            class="default-rounded text-white full-width q-mt-sm"
            :to="{ name: 'view-mission', params: { slug: mission.slug } }"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { createNamespacedHelpers } from "vuex-composition-helpers";
import BasicInfoComponent from "./BasicInfoComponent.vue";
import ManageComponent from "./ManageComponent.vue";
import { ref } from "vue";

const useAssents = createNamespacedHelpers("assents");

export default {
  name: "MissionProgressComponent",

  components: {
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
    const { ImgNotFound } = useAssents.useGetters(["ImgNotFound"]),
      // eslint-disable-next-line vue/no-setup-props-destructure
      { asset, mission } = props.mission,
      show_side = ref(true);

    const getImage = () => {
      return props.tab == "notEnrolled"
        ? asset
          ? asset.url
          : ImgNotFound
        : mission.asset
        ? mission.asset.url
        : ImgNotFound;
    };

    const getBadgePaticipantColor = (status) => {
      switch (status) {
        case "approved":
          return "green-7";
        case "cancelled":
          return "red-7";
        case "blocked":
          return "grey-7";
        case "analyzing":
          return "blue-7";
        case "disapproved":
          return "red-9";
      }
    };

    return {
      show_side,
      getImage,
      getBadgePaticipantColor,
    };
  },
};
</script>

<style scoped lang="scss">
.card-badge {
  padding: 10px;
  margin: auto;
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
