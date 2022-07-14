<template>
  <div class="col-12 col-md-5 q-mt-md q-mb-md" v-if="showCard()">
    <q-card class="card-points card-points-compacted" ref="cardPoints">
      <q-card-section
        class="card-points-header card-points-header-compacted"
        ref="cardPointsHeader"
        :style="`background-color: ${backgroundColor}; color: ${color};`"
      >
        <div class="row" @click="expandsCard()" style="cursor: pointer">
          <div
            class="col-2 column justify-center items-center"
            v-if="clusterPartnerId === clusterId"
          >
            <img
              src="/awards-icons/person.png"
              style="width: 3em;"
              alt="USER"
            />
          </div>
          <div
            :class="
              `${
                clusterPartnerId === clusterId
                  ? 'col-9'
                  : 'col-11 q-pl-md q-my-sm'
              } column justify-around items-start`
            "
          >
            <span
              :class="
                `${
                  clusterPartnerId === clusterId ? '' : ''
                } card-points-header-title`
              "
              >{{ level }}</span
            >
            <span
              class="card-points-header-subtitle"
              v-if="clusterPartnerId === clusterId"
              >{{ $t("global.u_are_here") }}</span
            >
          </div>
          <div class="col-1 column justify-center items-center">
            <img
              :src="`${getArrowIcon()}`"
              :style="
                `transform: ${
                  isExpanded === true ? 'rotate(180deg)' : 'rotate(0)'
                }`
              "
            />
          </div>
        </div>
      </q-card-section>
      <q-card-section class="card-points-body" ref="cardPointsBody">
        <div class="row q-pb-md">
          <div class="col-6 text-weight-bolder">
            <p>{{ $t("my_points.faq.percent") }}</p>
          </div>
          <div class="col-6 text-right">
            <p>{{ percent }}</p>
          </div>
        </div>
        <div class="row q-pb-sm" v-if="initial != null">
          <div class="col-6 text-weight-bolder">
            <p>{{ $t("my_points.faq.initial_value") }}</p>
          </div>
          <div class="col-6 text-right">
            <p>{{ toMoneyLabel(initial) }}</p>
          </div>
        </div>
        <div class="row q-pb-sm" v-if="initial != null">
          <div class="col-6 text-weight-bolder">
            <p>{{ $t("my_points.faq.final_value") }}</p>
          </div>
          <div class="col-6 text-right">
            <p>{{ toMoneyLabel(final) }}</p>
          </div>
        </div>
      </q-card-section>
    </q-card>
  </div>
</template>

<script>
import { toMoneyLabel } from "@/shared/helpers/numbersManipulation";
import { ref } from "vue";

export default {
  props: {
    backgroundColor: {
      type: String,
      default: "#000",
    },
    color: {
      type: String,
      default: "#fff",
    },
    level: {
      type: String,
      default: "Default",
    },
    percent: {
      type: String,
      default: "8%",
    },
    initial: {
      type: String,
      default: "R$ 0,00",
    },
    final: {
      type: String,
      default: "R$ 50.000,00",
    },
    clusterId: {
      required: true,
    },
    clusterPartnerId: { required: true },
  },
  setup(props) {
    let isExpanded = ref(false),
      cardPoints = ref(null),
      cardPointsBody = ref(null),
      cardPointsHeader = ref(null);

    const expandsCard = () => {
        isExpanded.value = !isExpanded.value;
        if (isExpanded.value === true) {
          cardPoints.value.$el.classList.remove("card-points-compacted");
          cardPoints.value.$el.classList.add("card-points-expanded");
          cardPointsHeader.value.$el.classList.remove(
            "card-points-header-compacted"
          );
          cardPointsHeader.value.$el.classList.add(
            "card-points-header-expanded"
          );
          cardPointsBody.value.$el.style.display = "block";
        } else {
          cardPoints.value.$el.classList.remove("card-points-expanded");
          cardPoints.value.$el.classList.add("card-points-compacted");
          cardPointsHeader.value.$el.classList.remove(
            "card-points-header-expanded"
          );
          cardPointsHeader.value.$el.classList.add(
            "card-points-header-compacted"
          );
          cardPointsBody.value.$el.style.display = "none";
        }
      },
      showCard = () => {
        if (props.clusterPartnerId == null) {
          return props.initial != null && props.final != null ? true : false;
        }
        return true;
      };

    return {
      showCard,
      isExpanded,
      cardPoints,
      expandsCard,
      toMoneyLabel,
      cardPointsBody,
      cardPointsHeader,
      getArrowIcon: () => {
        return props.backgroundColor == "#000000" ||
          props.backgroundColor == "#000000"
          ? "/awards-icons/down-arrow-icon.svg"
          : "/awards-icons/down-arrow-icon-black.svg";
      },
    };
  },
};
</script>

<style lang="scss" scoped>
.card-points {
  border-radius: 15px;
}

.card-points-header {
  width: 100%;
  padding: 10px;
}
.card-points-header-compacted {
  border-radius: 15px !important;
}
.card-points-header-expanded {
  border-radius: 20px 20px 0 0 !important;
}
.card-points-header-title {
  font-size: 1.2rem;
  font-weight: 600;
  text-transform: uppercase;
}
.card-points-header-subtitle {
  font-size: 0.8rem;
}
.card-points-body {
  width: 85%;
  padding-bottom: 10px;
  margin-bottom: 10px;
  margin: auto;
}
</style>
