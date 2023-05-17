<template>
  <div>
    <q-btn
      unelevated
      color="dark"
      :disable="!canRescueValue()"
      :loading="recuse_in_request"
      :label="$t('global.select')"
      @click="openModal()"
      class="q-ma-sm default-rounded text-weight-regular"
    />
  </div>

  <q-dialog v-model="dialog">
    <q-card class="width-container">
      <q-card-section class="row items-center q-pb-none">
        <q-space />
        <q-btn
          flat
          round
          dense
          v-close-popup
          icon="close"
          class="text-red text-weight-bolder"
        />
      </q-card-section>
      <q-card-section v-for="(item, i) in PrePaidCardInfo" :key="i">
        <div class="row" v-if="i == group">
          <div class="col-12 col-md-4 image-align">
            <img
              :src="getImages(PrePaidCardInfo[i].fotos)"
              class="image-width"
            />
          </div>
          <div class="col-12 col-md-8">
            <div class="column justify-start">
              <p
                v-html="PrePaidCardInfo[i].produto_nome"
                class="text-weight-bolder text-uppercase text-grey-8 prod-title q-mb-none"
              />
              <p
                class="q-mb-lg text-weight-bolder q-mb-none"
                v-html="PrePaidCardInfo[i].categoria_nome"
              />
              <p
                class=" text-weight-bolder text-uppercase text-grey-8 q-mb-none"
                v-html="$t('my_points.reward_pre_paid_card.description')"
              />
              <div
                v-if="PrePaidCardInfo[i].descricao.length < 200"
                class="text-justify prod-description"
                v-html="PrePaidCardInfo[i].descricao"
              />
              <div
                v-else
                class="text-justify prod-description"
                v-html="
                  PrePaidCardInfo[i].descricao &&
                  isCompacted.moreInformation === true
                    ? PrePaidCardInfo[i].descricao.substr(0, 150) + '...'
                    : PrePaidCardInfo[i].descricao
                "
              />
              <div
                class="q-mb-sm"
                v-if="PrePaidCardInfo[i].descricao.length > 200"
              >
                <span
                  v-if="isCompacted.moreInformation"
                  @click="
                    isCompacted.moreInformation = !isCompacted.moreInformation
                  "
                  style="cursor: pointer"
                  v-html="$t('global.show_more')"
                  class="text-blue-8 text-uppercase text-weight-bolder"
                />
                <span
                  v-else
                  style="cursor: pointer"
                  @click="
                    isCompacted.moreInformation = !isCompacted.moreInformation
                  "
                  class="text-blue-8 text-uppercase text-weight-bolder"
                  v-html="$t('global.show_less')"
                />
              </div>
            </div>
          </div>
        </div>
      </q-card-section>
      <q-card-section
        v-if="i == 0"
        class="
          bg-red-2
          justify-center
          q-ml-md q-mr-md q-mb-sm
          text-red-10 text-center
        "
      >
        <q-icon name="warning" style="font-size: 16pt" class="q-pr-sm" />
        <span v-html="$t('my_points.reward_pre_paid_card.alert')" />
      </q-card-section>
      <div
        class="row justify-center text-weight-medium"
        style="margin-top: -5px; margin-bottom: 10px"
      >
        <q-option-group
          inline
          color="black"
          v-model="group"
          :options="options"
          v-if="PrePaidCardInfo.length == 2"
        />
      </div>

      <q-card-section
        v-if="group == 0"
        class="justify-center q-ml-md q-mr-md q-mb-sm bg-grey-3"
        style="border-radius: 10px"
      >
        <div
          class="bg-white q-pa-md q-mb-md q-mt-sm text-weight-bolder text-center"
        >
          <p
            class="q-mb-none"
            v-html="
              $t('my_points.reward_pre_paid_card.calc_taxes1', {
                value_1: toMoneyLabel(PrePaidCardInfo[0].preco_btdi),
                value_2: toMoneyLabel(PrePaidCardInfo[0].preco),
                value_3: toMoneyLabel(PrePaidCardInfo[0].frete),
                value_4: toMoneyLabel(
                  getTax(
                    PrePaidCardInfo[0].preco_btdi,
                    PrePaidCardInfo[0].preco,
                    PrePaidCardInfo[0].frete
                  )
                ),
              })
            "
          />
        </div>
        <prePaidCardInformation :elegible_data="getPrePaidCardElegible" />
        <q-form @submit.prevent="confirmModal()">
          <q-toggle
            v-model="wasRead"
            :label="$t('my_points.reward_gift.confirm_check')"
          /><br />
          <p
            v-if="wasRead == false"
            style="font-size: 9pt"
            class="text-red-8 q-mt-sm q-ml-lg"
            v-html="$t('my_points.reward_gift.alerts.alert_check')"
          />
          <div align="right">
            <q-btn
              color="black"
              type="submit"
              :disable="
                !wasRead ||
                  !getPrePaidCardElegible.elegible ||
                  doc_pend.unfilled == 1
              "
              class="button-style"
              :label="$t('global.send')"
            />
            <q-btn
              flat
              color="primary"
              class="q-ml-sm button-style"
              :label="$t('global.cancel')"
              @click="cardNumber = ''"
              v-close-popup
            />
          </div>
        </q-form>
      </q-card-section>
      <q-card-section
        v-if="group == 1"
        class="bg-grey-3 justify-center q-ml-md q-mr-md q-mb-sm"
      >
        <div>
          <div
            class="bg-white q-pa-md default-rounded q-mt-sm text-weight-bolder text-center"
          >
            <p
              class="q-mb-none"
              v-html="
                $t('my_points.reward_pre_paid_card.calc_taxes2', {
                  value_1: toMoneyLabel(PrePaidCardInfo[1].preco_btdi),
                  value_2: toMoneyLabel(
                    PrePaidCardInfo[1].preco_btdi - PrePaidCardInfo[1].preco
                  ),
                  value_3: toMoneyLabel(PrePaidCardInfo[1].preco),
                })
              "
            />
          </div>
          <div class="q-mt-md q-mb-lg">
            <p
              class="text-weight-bolder"
              style="text-align: center; font-size: 10pt"
              v-html="
                $t('my_points.reward_pre_paid_card.disclaimer', {
                  value: toMoneyLabel(PrePaidCardInfo[1].preco),
                  option: option.title,
                })
              "
            />
          </div>
          <q-form @submit.prevent="confirmModal()" class="q-gutter-md q-mt-md">
            <div align="center">
              <q-input
                dense
                filled
                type="text"
                ref="ageRef"
                v-model="cardNumber"
                label="Número do cartão"
                mask="#### #### #### ####"
                style="max-width: 350px;"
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
              v-html="$t('my_points.reward_gift.alerts.alert_check')"
            />
            <div align="right">
              <q-btn
                color="black"
                type="submit"
                :disable="!wasRead"
                class="button-style"
                :label="$t('global.send')"
              />
              <q-btn
                flat
                color="primary"
                class="q-ml-sm button-style"
                :label="$t('global.cancel')"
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
import { onMounted, ref } from "vue";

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
    doc_pend: {
      type: Object,
      required: true,
    },
  },

  setup(props) {
    const { t } = useI18n();
    let PrePaidCardInfo = ref(null);

    const { partner, getPrePaidCardElegible, getPrePaidCardInfo } = useGetters({
        partner: "account/getPartnerAccount",
        getPrePaidCardElegible: "rescue_award/getPrePaidCardElegible",
        getPrePaidCardInfo: "rescue_award/getPrePaidCardInfo",
      }),
      {
        rescueReward,
        fetchReward,
        prePaidCardRescue,
        fetchCanRescuePaidCard,
      } = useActions({
        rescueReward: "rescue_award/rescueReward",
        fetchReward: "rescue_award/fetchReward",
        prePaidCardRescue: "rescue_award/prePaidCardRescue",
        fetchCanRescuePaidCard: "rescue_award/fetchCanRescuePaidCard",
      });

    const isCompacted = ref({
        moreInformation: true,
        moreInformationAdditional: true,
        descriptionDetails: true,
      }),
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
        finantial_value: parseFloat(PrePaidCardInfo.value[group].preco),
        amount: parseFloat(PrePaidCardInfo.value[group].preco_btdi),
        reward_option_id: props.data.option.reward_option_id,
        external_id: PrePaidCardInfo.value[group].codigo,
        quantity: 1,
        ...(group == 1 && prepaidNumber),
      };

      if (canRescueValue())
        rescueReward(data)
          .then(() =>
            fetchReward().then(() => {
              notifySuccess();
              window.location.reload();
            })
          )
          .catch(() => notifyError());
    };

    const getTax = (preco_btdi, preco, frete) =>
      parseFloat(preco_btdi) - (parseFloat(preco) + parseFloat(frete));

    onMounted(() => fetchCanRescuePaidCard());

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
      getPrePaidCardElegible,
      onSubmit,
      getImages,
      openModal,
      confirmModal,
      canRescueValue,
      getTax,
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
  width: 60%;
  margin-top: -20px;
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
