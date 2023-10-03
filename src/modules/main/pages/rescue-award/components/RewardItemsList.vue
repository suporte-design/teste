<template>
  <div class="reward default-card-border q-ma-sm">
    <div class="">
      <div class="icon-content text-center">
        <img :src="option.image" width="170" height="110" />
      </div>
      <div class="title" v-html="title" />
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

    <q-expansion-item expand-separator label="Wifi settings">
      <q-card>
        <q-card-section>
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quidem, eius
          reprehenderit eos corrupti commodi magni quaerat ex numquam, dolorum
          officiis modi facere maiores architecto suscipit iste eveniet
          doloribus ullam aliquid.
        </q-card-section>
        <div class="footer text-center">
          <RewardGiftModal
            v-if="option.type == 3"
            :option="option"
            :recuse_in_request="in_request"
            :disabled="canRescueValue() === false || doc_pend.unfilled == 1"
            :data="{
              point,
              option,
              amount,
              min_value,
              doc_pend: doc_pend.unfilled == 1,
              can_rescue: canRescueValue() == false,
            }"
          />
          <RewardMoney
            v-if="type == 2"
            :option="option"
            :doc_pend="doc_pend"
            :recuse_in_request="in_request"
            :data="{ amount, min_value, point }"
            :disabled="canRescueValue() === false || doc_pend.unfilled == 1"
          />
          <rewardPrepaidCardComponent
            v-if="type == 6"
            :option="option"
            :doc_pend="doc_pend"
            :recuse_in_request="in_request"
            :disabled="canRescueValue() === false || doc_pend.unfilled == 1"
            :data="{
              point,
              amount,
              option,
              min_value,
            }"
          />
        </div>
      </q-card>
    </q-expansion-item>
  </div>
  <docs-pend-component
    v-model="docPend"
    :docs_pend="doc_pend.pend"
    :label="'my_points.award.doc_pend_rescue_message'"
  />
</template>

<script>
import rewardPrepaidCardComponent from "./prepaidCard/rewardPrepaidCardComponent.vue";
import { toMoneyLabel } from "@/shared/helpers/numbersManipulation";
import { createNamespacedHelpers } from "vuex-composition-helpers";
import RewardMoney from "./money/RewardMoney";
import docsPendComponent from "./docsPendComponent.vue";
import RewardGiftModal from "./gift/RewardGiftModal.vue";
import { ref } from "vue";

const { useGetters } = createNamespacedHelpers("rescue_award");

export default {
  name: "Reward",

  components: {
    RewardMoney,
    RewardGiftModal,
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

    const canRescueValue = () => props.amount >= props.min_value,
      docPend = ref(false),
      showDocPendModal = () => {
        docPend.value = !docPend.value;
      };

    return {
      toMoneyLabel,
      in_request,
      docPend,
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
  padding: 30px 10px;
  max-width: 400px;
  min-width: 350px;
  margin-top: 1em;
  flex: 1;
  font-size: 1.3em;
  text-align: justify;
  .title {
    font-weight: 500;
    margin: 10px;
    text-align: center;
    text-transform: uppercase;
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
