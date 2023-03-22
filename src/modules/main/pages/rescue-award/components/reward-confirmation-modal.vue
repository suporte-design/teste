<template>
  <div class="q-pa-md q-gutter-sm">
    <q-btn
      class="q-ma-sm default-rounded text-weight-regular"
      @click="modalView = true"
      :disable="disabled"
      unelevated
      color="dark"
      :loading="recuse_in_request"
      :label="$t('global.select')"
    />
    <q-dialog v-model="modalView">
      <q-card>
        <q-bar class="bg-dark text-white">
          <q-icon name="whatshot" />
          <div class="text-bar">
            {{ $t("my_points.award.reward_option", { type: option.title }) }}
          </div>
          <q-space />
          <q-btn dense flat icon="close" v-close-popup>
            <q-tooltip>{{ $t("global.close") }}</q-tooltip>
          </q-btn>
        </q-bar>

        <q-card-section>
          <div class="q-pa-md">
            <div class="bg-grey-12 q-pt-lg q-pb-sm default-rounded">
              <div class="text-center">
                <q-img width="6em" :src="option.image" />
              </div>
              <div class="q-mt-md text-weight-bolder">
                <p
                  style="
                    text-align: center;
                    font-size: 12pt;
                    padding-left: 5px;
                    padding-right: 5px;
                  "
                >
                  {{ option.incentive_string }}
                </p>
              </div>
            </div>
            <div class="q-mt-md">
              <p
                class="text-weight-bolder"
                style="text-align: center; font-size: 12pt"
              >
                {{
                  $t("my_points.award.reward_alert_modal_text", {
                    type: option.title,
                  })
                }}
              </p>
            </div>
          </div>
          <div align="right">
            <q-btn
              class="default-rounded text-weight-regular"
              @click="select(null)"
              unelevated
              color="dark"
              :loading="in_request"
              :label="$t('my_points.award_rescue')"
            />
            <q-btn
              unelevated
              flat
              color="blue"
              :label="$t('global.cancel')"
              class="default-rounded text-weight-regular"
              v-close-popup
            />
          </div>
          {{ option.reward_option_id }}
        </q-card-section>
      </q-card>
    </q-dialog>
  </div>
</template>

<script>
import { createNamespacedHelpers } from "vuex-composition-helpers";
import { notifyError, notifySuccess } from "@/shared/helpers/notify";
import { toMoneyLabel } from "@/shared/helpers/numbersManipulation";
import { useRouter } from "vue-router";
import { ref } from "vue";

const { useActions } = createNamespacedHelpers("rescue_award");

export default {
  name: "RewardConfirmationModal",

  props: {
    disabled: {
      required: true,
      type: Boolean,
    },
    option: {
      type: Object,
      required: true,
    },
    data: {
      type: Object,
      required: true,
    },
  },

  setup(props) {
    const router = useRouter(),
      { rescueReward } = useActions(["rescueReward"]),
      canRescueValue = () => props.data.amount >= props.data.min_value,
      select = (item = null) => {
        item;
        if (canRescueValue()) {
          let data = {
            amount: props.data.point,
            reward_option_id: props.option.reward_option_id,
            external_id: null,
            quantity: 1,
          };
          rescueReward(data)
            .then(() => {
              notifySuccess();
              router.push({
                name: "my-points",
              });
            })
            .catch(() => notifyError());
        }
      },
      modalView = ref(false);

    return {
      modalView,
      toMoneyLabel,
      select,
      canRescueValue,
    };
  },
};
</script>
