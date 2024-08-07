<template>
  <div class="dash-widget full-height full-width">
    <div class="width-fit-content-flex" v-if="skeleton">
      <div class="widget-header row">
        <div class="title-widget text-ds-grey text-uppercase text-weight-medium">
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
    <div class="width-fit-content-flex dash-widget" :class="classes" v-else>
      <div class="widget-header">
        <div class="title-widget text-ds-grey text-uppercase text-weight-medium q-mt-none">
          <div class="row items-center" style="margin-top: -10px">
            <div :class="isMobile() ? 'col-10 col-md-6' : ''">
              {{ title }}
            </div>
            <div :class="isMobile() ? 'col-2' : ''">
              <tooltip :tooltip_message="tooltip_message" size="0.8rem"/>
            </div>
          </div>

          <div class="title-more-info" v-if="sub_label">
            <span class="text-capitalize text-ds-grey">{{ sub_label }}</span>
          </div>
        </div>
      </div>
      <div class="row widget-item-inner">
        <div class="col-3 q-align-center q-mt-sm">
          <q-img :src="require(`/public/dash-icons/${icon}`)" class="img" />
        </div>

        <div class="col-9">
          <div class="widget-content q-mt-sm column items-start" 
          :style="$q.screen.lt.md ? 'margin-left: 14px' : 'margin-left: 8px'" >
            <Vue3autocounter v-if="type === 'money'" class="text-counter-size" ref="counter" :startAmount="0"
              :endAmount="value" :duration="1" :prefix="$t('global.moneyTypeLabel') + ' '" separator="."
              decimalSeparator="," :decimals="2" :autoinit="true" />
            <Vue3autocounter v-if="type === 'number'" class="text-counter-size" ref="counter" :startAmount="0"
              :endAmount="value" :duration="1" separator="." decimalSeparator="," :decimals="2" :autoinit="true" />

            <div v-if="credits_under_analysis || identifier === 'points_expired_or_expires'"
            class="q-py-none q-mt-sm aligm-center text-small-info section-credits-under-analysis" 
            :style="{ color: colorFeeling[feeling] }">
              <span style="line-height: 1.2"> 
                <span v-text="toMoney(credits_under_analysis || reward_points_expired_soon)"/>
                <span 
                v-text="identifier === 'points_expired_or_expires' 
                ? ' créditos à expirar' 
                : ' créditos em análise' " />
                <tooltip :tooltip_message="identifier === 'points_expired_or_expires' 
                  ? $t('dashboard.tooltip_message.reward_points_expired_soon')
                  : $t('dashboard.credits_analysis')
                " size="0.5rem" />
              </span>
            </div>

            <div v-if="link === 'sales'" class="text-small-info q-mt-sm text-left"
              :style="{ color: colorFeeling[feeling] }">
              <span class="text-center" v-if="total_orders === 0" v-text="$t('dashboard.no_orders_in_the_period')"/>
              <span v-else>
                <strong>{{ total_orders }}</strong> <span v-text="total_orders > 1 ? 'pedidos' : 'pedido'" />
              </span>
            </div>

              <div class="text-small-info q-mt-sm" 
                v-if="link !== 'sales' && !credits_under_analysis 
                && identifier !== 'points_expired_or_expires'" 
                :style="{ color: colorFeeling[feeling] }"
              >
                <q-icon name="expand_less" />
                {{ type === "money" ? toMoneyLabel(details.past) : details.past }}
                ( {{ toPercent(details.percent) }}% )
             </div>
            <rickshaw-chart :color="colorFeeling[feeling]" :series="series" />
          </div>
        </div>
        <div class="container-btn-action" :class="link == 'sales' ? 'grid' : 'row justify-center'">
          <q-btn v-if="showRescueButton(button_title, value) && button_title" :href="link" color="ds-grey" outline
          size="sm" class="q-mt-xs btn-action">
            <q-icon :name="button_icon" />
            <span>{{ $t(button_title) }}</span>
          </q-btn>
          <span v-if="!showRescueButton(button_title, value)" class="text-center text-ds-grey"> {{
            $t("dashboard.reward_no_points_message") }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import RickshawChart from "@/modules/main/pages/home/components/rickshawChart";
import { toMoneyLabel } from "@/shared/helpers/numbersManipulation";
import Vue3autocounter from "vue3-autocounter";
import tooltip from "../../../components/tooltip.vue";
import { defineProps } from 'vue';
import { toMoney } from "../../../../../shared/helpers/numbersManipulation";
import { useQuasar } from "quasar"

defineProps({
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
  credits_under_analysis: {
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
  identifier: {
    type: String,
    default: null
  },
  reward_points_expired_soon: {
    type: Number,
    default: null
  },
  classes: {
    type: Array,
    default: () => []
  },
  button_title: {
    required: false,
    type: String,
  },
  button_icon: {
    required: false,
    type: String,
  },
});

const $q = useQuasar();

const isMobile = () => $q.screen.lt.md;

const fakeSeries = () => {
  let series = [];
  while (series.length < 5) {
    series.push({
      x: series.length,
      y: Math.floor(Math.random() * 10) + 1,
    });
  }

  return series;
};

const toPercent = (v) => {
  let value = parseFloat(parseFloat(v).toFixed(2));
  if (value > 100) {
    return `+100`;
  } else if (value < -100) {
    return `-100+ `;
  } else {
    return value;
  }
};

const showRescueButton = (buttonTitle, value) => {
  if (buttonTitle == "dashboard.reward_rescue_button" && value <= 0) {
    return false;
  } else {
    return true;
  }
};

const colorFeeling = {
  P: "#06d15c",
  N: "#C10015",
  Z: "#8ebce4",
};

</script>
<script>
export default {
  name: "Widget",
};
</script>

<style lang="scss">
.dash-widget {
  padding: 8px;

  .title-widget {
    font-size: 0.8em;
    margin-top: 5px;
    margin-bottom: 5px;
  }

  .text-counter-size {
    font-size: 20px;
    font-weight: 300;
    text-align: left;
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

.text-small-info {
  font-size: clamp(10px, 3vw, 14px) !important;
}

.mobile {
  .dash-widget {
    padding: 8px;

    .widget-content {
      text-align: center;
    }

    .title-widget {
      font-size: 0.65em;
      margin-top: 5px;
      margin-bottom: 5px;
    }

    .text-counter-size {
      font-size: 14px;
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
    width: 2.5rem;
  }
}

.section-credits-under-analysis, .section-credits-under-analysis .text-counter-size{
  font-size: clamp(10px, 3vw, 14px) !important;
  text-align: left;
}

.btn-action {
  padding: 4px 14px !important;
}

.container-btn-action,
.btn-action
{
  width: 100%;
  font-size: clamp(10px, 3vw, 14px);
}

.btn-action .q-btn__content{
  align-items: center;
  gap: 4px;
  display: flex;
  justify-content: center;
}

.btn-action span {
  font-size: clamp(10px, 1vw, 12px) !important;
  text-transform: initial;
}

.widget-points-expired {
  .text-small-info {
    color: #d63031 !important
  }
}

@media ( min-width: 599.99px ) {
  .container-btn-action,
  .btn-action
  {
    width: fit-content
  };

  .btn-action {
    width: 100%;
    padding: 4px 16px !important
  };
  
  .btn-action .q-btn__content{
    gap: 5px;
  }
}
</style>
