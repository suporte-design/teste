<template>
  <div class="dash-widget full-height full-width">
    <div class="width-fit-content-flex" v-if="skeleton">
      <div class="widget-header row">
        <div
          class="title-widget text-ds-grey text-uppercase text-weight-medium"
        >
          {{ title }}
        </div>
        <q-btn flat round v-if="tooltip" icon="helper" color="dark">
          <q-tooltip class="bg-dark" :offset="[10, 10]">
            {{ tooltip }}
          </q-tooltip>
        </q-btn>
      </div>
      <div class="widget-content q-mt-lg">
        <q-spinner-orbit size="20px" color="grey" />
      </div>
      <div class="widget-footer items-center row justify-between">
        <div class="text-small-info text-grey">
          <q-icon name="expand_less" />
          {{ type === "money" ? toMoneyLabel(0) : 0 }} ( {{ 0 }}% )
        </div>
        <rickshaw-chart color="#9e9e9e" :series="fakeSeries()" />
      </div>
    </div>
    <div class="width-fit-content-flex dash-widget" v-else>
      <div class="widget-header">
        <div
          class="title-widget text-ds-grey text-uppercase text-weight-medium"
        >
          <div class="row">
            <div class="col-md-6">
              {{ title }}

              <div><br /></div>
            </div>
            <div class="col">
              <q-btn
                flat
                round
                icon="helper"
                color="dark"
                v-if="tooltip_message"
                class="tooltip-dash"
              >
                <q-tooltip class="bg-dark" :offset="[10, 10]">
                  {{ $t(tooltip_message) }}
                </q-tooltip>
              </q-btn>
            </div>
          </div>

          <div class="title-more-info" v-if="sub_label">
            <span class="text-capitalize text-ds-grey">{{ sub_label }}</span>
          </div>
        </div>
      </div>
      <div class="row">
        <div class="col-4 q-align-center q-mt-sm">
          <q-img :src="require(`/public/dash-icons/${icon}`)" class="img" />
        </div>

        <div class="col-8">
          <div class="widget-content q-mt-sm">
            <vue3-autocounter
              v-if="type === 'money'"
              class="text-counter-size"
              ref="counter"
              :startAmount="0"
              :endAmount="value"
              :duration="1"
              :prefix="$t('global.moneyTypeLabel') + ' '"
              separator="."
              decimalSeparator=","
              :decimals="2"
              :autoinit="true"
            />
            <vue3-autocounter
              v-if="type === 'number'"
              class="text-counter-size"
              ref="counter"
              :startAmount="0"
              :endAmount="value"
              :duration="1"
              separator="."
              decimalSeparator=","
              :decimals="2"
              :autoinit="true"
            />
            <div v-if="link === 'sales'" class="text-small-info q-mt-sm text-left" 
            :style="{ color: colorFeeling[feeling] }">
              <span class="text-center" v-if="total_orders === 0">Nenhum pedido até o momento</span>
              <span v-else>
                <strong>{{ total_orders }}</strong> <span v-text="total_orders > 1 ? 'pedidos' : 'pedido'" />
              </span>
            </div>

            <div v-else class="text-small-info q-mt-sm" :style="{ color: colorFeeling[feeling] }">
              <q-icon name="expand_less" />
              {{ type === "money" ? toMoneyLabel(details.past) : details.past }}
              ( {{ toPercent(details.percent) }}% )
            </div>
            <rickshaw-chart :color="colorFeeling[feeling]" :series="series" />
          </div>
        </div>
        <div :class="link == 'sales' ? 'grid' : 'row justify-center'">
          <q-btn
            v-if="showRescueButton(button_title, value) && button_title"
            :href="link"
            color="ds-grey"
            outline
            size="sm"
            ><q-icon :name="button_icon" class="q-px-sm"></q-icon
            >{{ $t(button_title) }}
          </q-btn>
          <span
            v-if="!showRescueButton(button_title, value)"
            class="text-center text-ds-grey"
            > {{ $t("dashboard.reward_no_points_message") }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import RickshawChart from "@/modules/main/pages/home/components/rickshawChart";
import { toMoneyLabel } from "@/shared/helpers/numbersManipulation";
import Vue3autocounter from "vue3-autocounter";

export default {
  name: "Widget",

  components: {
    RickshawChart,
    "vue3-autocounter": Vue3autocounter,
  },

  props: {
    skeleton: {
      type: Boolean,
      default: false,
    },
    type: {
      type: String,
      default: "number",
    },
    total_orders: {
      type: Number,
    },
    feeling: {
      type: String,
      default: "Z",
    },
    value: {
      type: Number,
    },
    details: {
      type: Object,
    },
    title: {
      required: true,
      type: String,
    },
    link: {
      required: false,
      type: String,
    },
    sub_label: {
      required: false,
      type: String,
    },
    tooltip_message: {
      type: String,
    },
    tooltip: {
      type: String,
    },
    series: {
      type: Array,
    },
    icon: {
      type: String,
    },
    button_title: {
      required: false,
      type: String,
    },
    button_icon: {
      required: false,
      type: String,
    },
  },

  setup() {
    return {
      fakeSeries() {
        let series = [];
        while (series.length < 5) {
          series.push({
            x: series.length,
            y: Math.floor(Math.random() * 10) + 1,
          });
        }

        return series;
      },
      toMoneyLabel,
      toPercent(v) {
        let value = parseFloat(parseFloat(v).toFixed(2));
        if (value > 100) {
          return `+100`;
        } else if (value < -100) {
          return `-100+ `;
        } else {
          return value;
        }
      },
      showRescueButton(buttonTitle, value) {
        if (buttonTitle == "dashboard.reward_rescue_button" && value <= 0) {
          return false;
        } else {
          return true;
        }
      },
      colorFeeling: {
        P: "#06d15c",
        N: "#C10015",
        Z: "#8ebce4",
      },
    };
  },
};
</script>

<style lang="scss">
.dash-widget {
  padding: 10px;
  .title-widget {
    font-size: 0.8em;
    margin-top: 5px;
    margin-bottom: 5px;
  }
  .text-counter-size {
    font-size: 20px;
    font-weight: 300;
    color: #2b343f;
  }
  .tooltip-dash {
    margin: -15px 0px;
    padding: 5px;
  }
  .widget-header {
    .q-btn {
      .q-icon {
        justify-content: unset !important;
      }
    }
  }
}

.img {
  margin-left: 10px;
  margin-top: 5px;
  width: 3.5em;
}

.mobile {
  .dash-widget {
    padding: 10px;
    .widget-content {
      text-align: center;
    }
    .title-widget {
      font-size: 0.6em;
      margin-top: 5px;
      margin-bottom: 5px;
    }
    .text-counter-size {
      font-size: 14px;
    }
    .text-small-info {
      font-size: 10px;
      margin: 10px;
    }
    .widget-footer {
      display: flex;
      justify-content: center;
    }
    .tooltip-dash {
      margin: none;
      padding: none;
    }
  }
  .img {
    padding-top: 1px;
    margin-left: 0px;
    width: 3em;
  }
}
</style>
