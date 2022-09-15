<template>
  <div class="reward">
    <div
      class="
        reward-item
        no-wrap
        default-rounded default-shadow
        row
        justify-between
      "
    >
      <div class="reward-badge row justify-center flex-center">
        <div class="container">
          <q-img width="5em" :src="reward.option.image_full_path" />
        </div>
      </div>
      <div
        class="
          reward-item-info
          q-ma-lg
          width-100
          row
          flex-center
          justify-between
        "
      >
        <div class="order-details-item">
          <div class="text-weight-large text-uppercase p-title">
            {{ reward.option.title }}
          </div>
          <div class="p-status">{{ created_date }}</div>
        </div>
        <div class="order-details-item">
          <div class="text-weight-medium text-grey-7">
            <strong>Créditos Utilizados:</strong>
            {{ reward.amount }}
          </div>
          <div class="text-weight-medium text-grey-7 q-mt-sm">
            <strong>Valor Final:</strong>
            {{ toMoneyLabel(reward.finantial_value) }}
          </div>
        </div>
      </div>
      <div class="control row">
        <button @click="show_products = !show_products" class="button-chevron">
          <i
            class="fa"
            :class="{
              'fa-chevron-down': !show_products,
              'fa-chevron-up': show_products,
            }"
          >
          </i>
        </button>
      </div>
    </div>
    <div v-if="show_products" class="details default-rounded">
      <div class="content">
        <awards :awards="reward.awards" />
      </div>
    </div>
  </div>
</template>

<script>
import { toMoneyLabel } from "@/shared/helpers/numbersManipulation";
import Awards from "./awards";
import { get } from "lodash";
import moment from "moment";
import { ref } from "vue";

export default {
  name: "RewardItem",

  components: {
    Awards,
  },

  props: {
    reward: {
      type: Object,
      required: true,
    },
  },

  setup(props) {
    const show_products = ref(false);
    const created_date = moment(get(props.reward, "created_at")).format("LL");

    return {
      show_products,
      created_date,
      toMoneyLabel: toMoneyLabel,
    };
  },
};
</script>

<style scoped lang="scss">
.reward {
  &.AAP,
  &.CAN {
    opacity: 0.6;
  }
  &.CAN {
    .p-title {
      text-decoration: line-through;
    }
    .p-status {
      color: var(--q-negative) !important;
    }
  }
  .reward-item {
    background-color: #eeeeee;
    .reward-badge {
      max-width: 180px;
      width: 100%;
      background: #d8d8d8;
      border-radius: 10px;
      font-weight: 400;
      min-width: 134px;
      text-align: center;
      color: aliceblue;
    }
  }
  .reward-item-info {
    .p-title {
      color: #2f3235;
    }
    .p-status {
      font-weight: 500;
      font-size: 13px;
      margin-top: 10px;
      color: #666666;
    }
  }
  .control {
    .button-chevron {
      background: transparent;
      border: none;
      cursor: pointer;
      outline: none;
      padding: 0 25px;
    }
  }
  .details {
    background: #eeeeee;
    padding: 20px;
    margin-top: -20px;
    .content {
      margin-top: 3px;
      border-top: 1px solid #e4e4e4;
      position: relative;
      .d-badge {
        position: absolute;
        left: -140px;
        top: 10px;
        font-weight: 400;
      }
    }
  }
}
.mobile {
  .reward {
    .reward-item {
      .reward-badge {
        font-size: 10px;
        min-width: 80px;
      }
    }
    .order-details-item {
      font-size: 12px;
    }
    .details {
      .content {
        margin-left: 0;
      }
    }
  }
}
</style>
