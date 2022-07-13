<template>
  <q-card
    class="card-points card-points-compacted col-12 col-lg-3"
    ref="cardPoints"
    v-if="showCard()"
  >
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
          <img src="../assets/icons/user-icon.svg" alt="" />
        </div>
        <div
          :class="
            `${
              clusterPartnerId === clusterId
                ? 'col-8'
                : 'col-10 q-pl-md q-my-sm'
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
            >(Você está aqui)</span
          >
        </div>
        <div class="col-2 column justify-center items-center">
          <img
            src="../assets/icons/down-arrow-icon.svg"
            alt=""
            :style="
              `transform: ${
                isExpanded === true ? 'rotate(180deg)' : 'rotate(0)'
              }`
            "
          />
        </div>
      </div>
    </q-card-section>
    <q-card-section
      class="card-points-body"
      ref="cardPointsBody"
      style="display: none"
    >
      <div class="row q-py-sm">
        <div class="col-6 text-weight-bolder">
          <p>{{ $t("my_points.faq.percent") }}</p>
        </div>
        <div class="col-6 text-right">
          <p>{{ percent }}</p>
        </div>
      </div>
      <div class="row q-py-sm">
        <div class="col-6 text-weight-bolder">
          <p>{{ $t("my_points.faq.initial_value") }}</p>
        </div>
        <div class="col-6 text-right">
          <p>{{ toMoneyLabel(initial) }}</p>
        </div>
      </div>
      <div class="row q-py-sm">
        <div class="col-6 text-weight-bolder">
          <p>{{ $t("my_points.faq.final_value") }}</p>
        </div>
        <div class="col-6 text-right">
          <p>{{ toMoneyLabel(final) }}</p>
        </div>
      </div>
    </q-card-section>
  </q-card>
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
      default: null,
    },
    clusterPartnerId: {
      default: null,
    },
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
      showCard = () =>
        props.initial != null && props.final != null ? true : false;

    return {
      isExpanded,
      expandsCard,
      cardPoints,
      cardPointsBody,
      cardPointsHeader,
      toMoneyLabel,
      showCard,
    };
  },
};
</script>
<style lang="scss" scoped>
.card-points {
  border-radius: 20px;
  margin-top: 1rem;
}

.card-points-expanded {
  height: 250px;
}

.card-points-compacted {
  height: 4rem;
}

.card-points-header {
  width: 100%;
  padding: 10px;
  color: white;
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
}

.card-points-header-subtitle {
  font-size: 0.8rem;
}

.card-points-body {
  width: 85%;
  height: 65%;
  margin: auto;
}

@media (min-width: 720px) {
  .card-points {
    width: 40%;
  }
}
</style>
