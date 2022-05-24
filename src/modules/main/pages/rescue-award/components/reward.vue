<template>
  <div
    class="reward default-card-border default-rounded"
    :class="{ disabled: canRescueValue() === false }"
  >
    <div class="title" v-html="title" />
    <div class="icon-content text-center">
      <q-img width="5em" :src="option.image" />
    </div>
    <div class="receiver" v-html="receiver" />
    <div class="descriptions">
      <p
        v-for="(description, key) in descriptions"
        :key="key"
        v-html="'- ' + description"
      />
    </div>
    <p
      class="
        text-negative text-center
        bg-grey-11
        default-rounded
        text-weight-light text-subtitle-small
      "
    >
      {{ $t("my_points.award.min_rescue_value") }}
      <span>{{ toMoneyLabel(min_value) }}</span>
    </p>
    <div class="footer text-center">
      <reward-items
        v-if="option.hasChildren && title === 'Gift Card'"
        class="q-mt-sm"
        :option="option"
        :recuse_in_request="in_request"
        :disabled="canRescueValue() === false"
        :data="{
          point: point,
          option: option,
          amount: amount,
          min_value: min_value,
        }"
      />

      <reward-items3
        v-if="option.hasChildren && title === 'Gift Card'"
        class="q-mt-sm"
        :option="option"
        :recuse_in_request="in_request"
        :disabled="canRescueValue() === false"
        :data="{
          point: point,
          option: option,
          amount: amount,
          min_value: min_value,
        }"
      />

      <reward-items2
        v-if="option.hasChildren && title !== 'Gift Card'"
        :option="option"
        :recuse_in_request="in_request"
        :disabled="canRescueValue() === false"
        @selected="select"
      />

      <reward-confirmation-modal
        v-if="!option.hasChildren && title !== 'Gift Card'"
        :option="option"
        :recuse_in_request="in_request_modal"
        :disabled="canRescueValue() === false"
        :data="{ amount: amount, min_value: min_value, point: point }"
      />
    </div>
  </div>
</template>
<script>
import { createNamespacedHelpers } from "vuex-composition-helpers";
import RewardItems from "./reward-items";
import RewardItems2 from "./reward-items2";
import RewardItems3 from "./reward-items3";
import RewardConfirmationModal from "./reward-confirmation-modal";
import { toMoneyLabel } from "@/shared/helpers/numbersManipulation";

const { useGetters } = createNamespacedHelpers("rescue_award");

export default {
  components: {
    RewardItems,
    RewardItems2,
    RewardItems3,
    RewardConfirmationModal,
  },
  props: {
    title: {
      type: String,
      required: true,
    },
    amount: {
      type: Number,
      required: true,
    },
    point: {
      type: Number,
      required: true,
    },
    type: {
      type: Number,
      required: true,
    },
    receiver: {
      type: String,
      required: true,
    },
    min_value: {
      type: Number,
      required: true,
    },
    descriptions: {
      type: Array,
      required: true,
    },
    option: {
      type: Object,
      required: true,
    },
  },
  setup(props) {
    const { in_request, in_request_modal } = useGetters({
      in_request: "tradeInRequest",
      in_request_modal: "tradeInRequest",
    });

    function getImgByType() {
      return {
        1: "/icons-cards/voucher.png",
        2: "/icons-cards/money.png",
        3: "/icons-cards/giftcard.png",
      }[props.type];
    }

    function canRescueValue() {
      return props.amount >= props.min_value;
    }

    return {
      toMoneyLabel,
      getImgByType,
      canRescueValue,
      in_request,
      in_request_modal,
    };
  },
};
</script>
<style scoped lang="scss">
.reward {
  &.disabled {
    opacity: 0.5;
  }
  display: flex;
  background: #f3f3f3;
  flex-direction: column;
  justify-content: space-between;
  align-items: stretch;
  color: #3b3b3b;
  font-size: 1.4em;
  padding: 10px 30px;
  max-width: 400px;
  min-width: 350px;
  margin-top: 1em;
  flex: 1;
  text-align: justify;
  .title,
  .receiver {
    font-weight: 500;
    margin: 10px;
    font-size: 0.9em;
    text-align: center;
  }
  .descriptions {
    margin-top: 40px;
    margin-bottom: 40px;
    p {
      font-size: 0.9em;
      color: black;
    }
  }
}
.mobile {
  .reward {
    min-width: 300px;
  }
}
</style>