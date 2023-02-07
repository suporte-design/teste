<template>
  <div>
    <q-btn
      class="q-ma-sm default-rounded text-weight-regular"
      @click="openModal()"
      :disable="disabled"
      :loading="recuse_in_request"
      unelevated
      color="dark"
      :label="$t('global.select')"
    />
  </div>
  <q-dialog v-model="dialog">
    <q-card class="width-container">
      <q-card-section class="row items-center q-pb-none">
        <q-space />
        <q-btn
          icon="close"
          class="text-red text-weight-bolder"
          flat
          round
          dense
          v-close-popup
        />
      </q-card-section>
      <q-card-section
        class="margin"
        v-for="(item, i) in PrePaidCardInfo"
        :key="i"
      >
        <div class="row" v-if="i == group">
          <div class="col-12 col-md-4 image-align">
            <img
              :src="getImages(PrePaidCardInfo[i].fotos)"
              class="image-width"
            />
          </div>
          <div class="col-12 col-md-8">
            <div class="column justify-start items-start">
              <span
                class="q-mb-lg text-uppercase text-weight-bolder text-grey-8"
              >
                {{ option.title }}
                {{ toMoneyLabel(PrePaidCardInfo[i].preco_de) }}
              </span>
              <span
                class="text-weight-bolder text-uppercase text-grey-8 prod-title"
              >
                {{ PrePaidCardInfo[i].produto_nome }}
              </span>
              <span class="q-mb-lg text-weight-bolder">
                {{ PrePaidCardInfo[i].categoria_nome }}</span
              >
              <span class=" text-weight-bolder text-uppercase text-grey-8">
                {{ $t("my_points.reward_pre_paid_card.description") }}
              </span>

              <div class="text-justify prod-description">
                {{
                  PrePaidCardInfo[i].descricao &&
                  isCompacted.moreInformation === true
                    ? PrePaidCardInfo[i].descricao.substr(0, 150) + "..."
                    : PrePaidCardInfo[i].descricao
                }}
              </div>
              <div class="q-mb-sm">
                <span
                  v-if="isCompacted.moreInformation"
                  @click="
                    isCompacted.moreInformation = !isCompacted.moreInformation
                  "
                  class="text-blue-8 text-uppercase text-weight-bolder"
                  style="cursor: pointer"
                >
                  {{ $t("global.show_more") }}
                </span>
                <span
                  v-else
                  @click="
                    isCompacted.moreInformation = !isCompacted.moreInformation
                  "
                  class="text-blue-8 text-uppercase text-weight-bolder"
                  style="cursor: pointer"
                >
                  {{ $t("global.show_less") }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </q-card-section>
      <q-card-section
        v-if="i == 0"
        class="
          justify-center
          q-ml-md q-mr-md q-mb-sm
          bg-red-2
          text-red-10 text-center
        "
      >
        <q-icon name="warning" style="font-size: 16pt" class="q-pr-sm" />
        <span v-html="$t('my_points.reward_pre_paid_card.alert')"></span>
      </q-card-section>
      <div
        class="row justify-center q-py-md text-weight-medium"
        style="font-size:14
        px"
      >
        <q-option-group
          v-model="group"
          :options="options"
          color="black"
          inline
          v-if="PrePaidCardInfo.length == 2"
        />
      </div>
      <q-card-section
        v-if="group == 0"
        class="justify-center q-ml-md q-mr-md q-mb-sm bg-grey-2"
        style="border-radius: 10px"
      >
        <prePaidCardInformation />
        <q-form @submit.prevent="confirmModal()" class="q-gutter-md q-mt-sm">
          <q-toggle
            v-model="wasRead"
            :label="$t('my_points.reward_gift.confirm_check')"
          /><br />
          <p
            v-if="wasRead == false"
            style="font-size: 9pt"
            class="text-red-8 q-mt-sm q-ml-lg"
          >
            {{ $t("my_points.reward_gift.alerts.alert_check") }}
          </p>
          <div align="right">
            <q-btn
              class="button-style"
              :label="$t('global.send')"
              color="black"
              type="submit"
            />
            <q-btn
              :label="$t('global.cancel')"
              color="primary"
              flat
              class="q-ml-sm button-style"
              @click="cardNumber = ''"
              v-close-popup
            />
          </div>
        </q-form>
      </q-card-section>
      <q-card-section
        v-if="group == 1"
        class="bg-grey-2 justify-center q-ml-md q-mr-md q-mb-sm"
        style="border-radius: 10px"
      >
        <div class="q-pa-md">
          <div class="bg-grey-12 q-pt-lg q-pb-sm default-rounded">
            <div class="text-center">
              <q-icon size="6em" name="credit_card" />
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
                {{ toMoneyLabel(PrePaidCardInfo[1].preco_btdi) }} - ({{
                  toMoneyLabel(
                    PrePaidCardInfo[1].preco_btdi - PrePaidCardInfo[1].preco_de
                  )
                }}
                {{ $t("my_points.reward_pre_paid_card.taxesAndFees") }}) =
                {{ toMoneyLabel(PrePaidCardInfo[1].preco_de) }}
              </p>
            </div>
          </div>
          <div class="q-mt-md">
            <p
              class="text-weight-bolder q-mx-lg"
              style="text-align: center; font-size: 12pt"
            >
              {{
                $t("my_points.reward_pre_paid_card.disclaimer", {
                  value: toMoneyLabel(PrePaidCardInfo[1].preco_de),
                  option: option.title,
                })
              }}
            </p>
          </div>

          <q-form @submit.prevent="confirmModal()" class="q-gutter-md q-mt-sm">
            <div align="center">
              <q-input
                filled
                type="text"
                ref="ageRef"
                v-model="cardNumber"
                label="Número do cartão"
                mask="#### #### #### ####"
                style="max-width:350px; width:100%"
                :rules="[(value) => checkPrePaidCardNumber(value)]"
                lazy-rules="ondemand"
              />
            </div>
            <q-toggle
              v-model="wasRead"
              :label="$t('my_points.reward_gift.confirm_check')"
            /><br />
            <p
              v-if="wasRead == false"
              style="font-size: 9pt"
              class="text-red-8 q-mt-sm q-ml-lg"
            >
              {{ $t("my_points.reward_gift.alerts.alert_check") }}
            </p>
            <div align="right">
              <q-btn
                class="button-style"
                :label="$t('global.send')"
                color="black"
                type="submit"
              />
              <q-btn
                :label="$t('global.cancel')"
                color="primary"
                flat
                class="q-ml-sm button-style"
                @click="cardNumber = ''"
                v-close-popup
              />
            </div>
          </q-form>
        </div>
      </q-card-section>
    </q-card>
  </q-dialog>
  <reward-confirmation-modal-component
    v-model="confirmationDialog"
    :image="'/present-icon.svg'"
    :message="$t('my_points.reward_gift.final_confirmation')"
    @submit="onSubmit(group)"
  />
</template>

<script>
import rewardConfirmationModalComponent from "@/modules/main/components/rewardConfirmationModalComponent.vue";
import { checkPrePaidCardNumber } from "@/shared/helpers/validationHelper";
import { toMoneyLabel } from "@/shared/helpers/numbersManipulation";
import { notifyError, notifySuccess } from "@/shared/helpers/notify";
import prePaidCardInformation from "./prePaidCardInformation.vue";
import { useGetters, useActions } from "vuex-composition-helpers";
import { useI18n } from "vue-i18n";
import { ref } from "vue";

export default {
  name: "rewardPrepaidCardComponent",

  components: { prePaidCardInformation, rewardConfirmationModalComponent },

  props: {
    option: {
      type: Object,
      required: true,
    },
    data: {
      type: Object,
      required: true,
    },
    recuse_in_request: {
      type: Boolean,
      required: true,
    },
  },

  setup(props) {
    let PrePaidCardInfo = ref(null);

    const { partner, getPrePaidCardInfo } = useGetters({
        partner: "account/getPartnerAccount",
        getPrePaidCardInfo: "rescue_award/getPrePaidCardInfo",
      }),
      { rescueReward, fetchReward, prePaidCardRescue } = useActions({
        rescueReward: "rescue_award/rescueReward",
        fetchReward: "rescue_award/fetchReward",
        prePaidCardRescue: "rescue_award/prePaidCardRescue",
      }),
      isCompacted = ref({
        moreInformation: true,
        moreInformationAdditional: true,
        descriptionDetails: true,
      }),
      { t } = useI18n(),
      options = [
        {
          label: t("my_points.reward_pre_paid_card.op0label"),
          value: 0,
        },
        {
          label: t("my_points.reward_pre_paid_card.op1label"),
          value: 1,
        },
      ];

    const load = ref(false),
      group = ref(0),
      cardNumber = ref(""),
      wasRead = ref(true),
      dialog = ref(false),
      confirm = ref(""),
      confirmationDialog = ref(false);

    const confirmModal = () => {
        if (wasRead.value == true) confirmationDialog.value = true;
      },
      canRescueValue = () => props.data.amount >= props.data.min_value;

    const getImages = (images) =>
        images != null
          ? JSON.parse(images).g
          : "/awards-icons/img_not_found.png",
      openModal = async () => {
        await prePaidCardRescue({ value: props.option.total_points });
        PrePaidCardInfo.value = getPrePaidCardInfo.value;
        dialog.value = true;
      };

    const onSubmit = (group) => {
      let prepaidNumber = {
        accesso_card: cardNumber.value.replace(/\s/g, ""),
      };

      let data = {
        partner_email: partner.email_principal,
        amount: parseFloat(PrePaidCardInfo.value[group].preco_de),
        reward_option_id: props.data.option.reward_option_id,
        external_id: PrePaidCardInfo.value[group].codigo,
        quantity: 1,
        ...(group == 1 && prepaidNumber),
      };

      if (canRescueValue())
        rescueReward(data)
          .then(() => fetchReward())
          .catch(() => notifyError())
          .finally(() => {
            notifySuccess();
            window.location.reload();
          });
    };

    return {
      load,
      group,
      dialog,
      options,
      confirm,
      wasRead,
      cardNumber,
      isCompacted,
      toMoneyLabel,
      PrePaidCardInfo,
      confirmationDialog,
      checkPrePaidCardNumber,
      onSubmit,
      getImages,
      openModal,
      confirmModal,
    };
  },
};
</script>

<style lang="scss" scoped>
.width-container {
  min-width: 60vw;
  max-width: 60vw;
}
.image-align {
  text-align: center;
}
.image-width {
  width: 70%;
}
.confirm-area {
  border: 1px solid black;
  padding: 2em;
}
.button-style {
  padding: 4px;
  padding-left: 20px;
  padding-right: 20px;
  border-radius: 10px;
}
.prod-title {
  font-size: 14pt;
}
.prod-description {
  width: 95%;
}

@media (max-width: 1284px) {
  .width-container {
    max-width: 100vw;
  }
  .image-align {
    text-align: center;
  }
  .image-width {
    width: 60%;
  }
  .prod-title {
    font-size: 12pt;
  }
}

@media (max-width: 600px) {
  .prod-description {
    width: 100%;
  }
}
.mobile {
  .width-container {
    min-width: 95vw;
    padding-left: 10px;
  }
}
</style>
