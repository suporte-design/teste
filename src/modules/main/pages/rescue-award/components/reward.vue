<template>
  <div class="reward default-card-border default-rounded q-ma-sm">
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
      v-if="doc_pend.unfilled"
      class="text-negative text-center bg-grey-11 default-rounded text-weight-light text-subtitle-small"
    >
      {{ $t("my_points.award.doc_pend_rescue_value") }}
      <q-icon
        name="warning"
        tooltip="Clique"
        style="font-size: 20pt; cursor: pointer"
        @click="showDocPendModal()"
      >
        <q-tooltip anchor="bottom middle" self="top middle">
          {{ $t("my_points.award.doc_pend_rescue_alert") }}
        </q-tooltip>
      </q-icon>
    </p>
    <p
      v-if="canRescueValue() === false"
      class="text-negative text-center bg-grey-11 default-rounded text-weight-light text-subtitle-small"
    >
      {{ $t("my_points.award.min_rescue_value") }}
      <br />
      <span>{{ toMoneyLabel(min_value) }}</span>
    </p>
    <div class="footer text-center">
      <reward-items
        v-if="option.hasChildren && title === 'Gift Card'"
        class="q-mt-sm"
        :option="option"
        :recuse_in_request="in_request"
        :disabled="canRescueValue() === false || doc_pend.unfilled == 1"
        :data="{
          point: point,
          option: option,
          amount: amount,
          min_value: min_value,
          doc_pend: doc_pend.unfilled == 1,
          can_rescue: canRescueValue() == false,
        }"
      />
      <reward-items2
        v-if="option.hasChildren && title !== 'Gift Card' && type !== '6'"
        :option="option"
        :recuse_in_request="in_request"
        :disabled="canRescueValue() === false || doc_pend.unfilled == 1"
        @selected="select"
      />
      <reward-confirmation-modal
        v-if="!option.hasChildren && title !== 'Gift Card' && type !== '6'"
        :option="option"
        :recuse_in_request="in_request"
        :disabled="canRescueValue() === false || doc_pend.unfilled == 1"
        :doc_pend="doc_pend"
        :data="{ amount: amount, min_value: min_value, point: point }"
      />
      <rewardPrepaidCardComponent
        v-if="!option.hasChildren && title !== 'Gift Card' && type == '6'"
        :option="option"
        :disabled="canRescueValue() === false || doc_pend.unfilled == 1"
        :doc_pend="doc_pend"
        :recuse_in_request="in_request"
        :data="{
          amount: amount,
          option: option,
          min_value: min_value,
          point: point,
        }"
      />
    </div>
  </div>
  <docs-pend-component
    v-model="docPend"
    :docs_pend="doc_pend.pend"
    :label="'my_points.award.doc_pend_rescue_message'"
  />
</template>

<script>
import { createNamespacedHelpers } from "vuex-composition-helpers";
import { toMoneyLabel } from "@/shared/helpers/numbersManipulation";
import RewardConfirmationModal from "./reward-confirmation-modal";
import rewardPrepaidCardComponent from "./rewardPrepaidCardComponent.vue";
import docsPendComponent from "./docsPendComponent.vue";
import RewardItems2 from "./reward-items-more";
import RewardItems from "./reward-items";
import { ref } from "vue";

const { useGetters } = createNamespacedHelpers("rescue_award");

export default {
  name: "Reward",

  components: {
    RewardItems,
    RewardItems2,
    RewardConfirmationModal,
    rewardPrepaidCardComponent,
    docsPendComponent,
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
    doc_pend: { type: Object, required: true },
  },

  setup(props) {
    const { in_request } = useGetters({
      in_request: "tradeInRequest",
    });

    const getImgByType = () => {
      return {
        1: "/icons-cards/voucher.png",
        2: "/icons-cards/money.png",
        3: "/icons-cards/giftcard.png",
      }[props.type];
    };

    const canRescueValue = () => props.amount >= props.min_value,
      docPend = ref(false),
      showDocPendModal = () => {
        docPend.value = !docPend.value;
      };

    return {
      toMoneyLabel,
      in_request,
      docPend,
      getImgByType,
      canRescueValue,
      showDocPendModal,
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
