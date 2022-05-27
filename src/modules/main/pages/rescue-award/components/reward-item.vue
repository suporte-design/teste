<template>
  <q-dialog v-model="confirmationDialog">
    <q-card width-container class="q-pa-lg">
      <div class="row justify-center">
        <img src="../assets/icons/present-icon.svg" alt="" style="width: 20%" />
      </div>
      <div class="row justify-center q-mt-sm">
        <p>{{ $t("my_points.reward_gift.final_confirmation") }}</p>
      </div>
      <q-card-actions
        class="row justify-center"
        style="width: 100%; padding-top: 1rem"
      >
        <q-btn color="black" label="Confirmar" @click="onButtonClick()" />
        <q-btn label="Cancelar" v-close-popup />
      </q-card-actions>
    </q-card>
  </q-dialog>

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
      <q-card-section class="margin">
        <div class="row">
          <div class="col-12 col-md-4 image-align">
            <img :src="getImages(itemSelected.imagens)" class="image-width" />
          </div>
          <div class="col-12 col-md-8">
            <div class="column justify-start items-start">
              <span
                class="q-mb-lg text-uppercase text-weight-bolder text-grey-8"
              >
                {{
                  $t("my_points.reward_gift.gift_value", {
                    value: toMoneyLabel(parseInt(itemSelected.preco)),
                  })
                }}
              </span>
              <span
                class="text-weight-bolder text-uppercase text-grey-8 prod-title"
              >
                {{ itemSelected.produto_nome.split(" -")[0] }}
              </span>
              <span class="q-mb-lg text-weight-bolder">{{
                itemSelected.categoria_nome
              }}</span>

              <div class="text-justify prod-description">
                {{
                  isCompacted.moreInformation === true
                    ? itemSelected.descricao.substr(0, 150) + "..."
                    : itemSelected.descricao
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
                  Ver mais
                </span>
                <span
                  v-else
                  @click="
                    isCompacted.moreInformation = !isCompacted.moreInformation
                  "
                  class="text-blue-8 text-uppercase text-weight-bolder"
                  style="cursor: pointer"
                >
                  Ver menos
                </span>
              </div>
            </div>
          </div>
        </div>

        <q-expansion-item
          class="q-mt-sm"
          expand-separator
          icon="add"
          :label="$t('my_points.reward_gift.expansion_item_title')"
          @click="
            (isCompacted.moreInformationAdditional =
              !isCompacted.moreInformationAdditional),
              ableButtom1()
          "
        >
          <q-card>
            <q-card-section>
              <div
                class="modal-information-container-dropdown"
                v-for="info in informationAdditional(itemSelected)"
                :key="info.chave"
                v-show="isCompacted.moreInformationAdditional === false"
              >
                <div
                  class="
                    text-weight-bolder text-grey-8 text-uppercase text-justify
                    q-mb-sm
                  "
                >
                  {{ info.chave }}
                </div>
                <p class="text-justify">{{ info.valor }}</p>
              </div>
            </q-card-section>
          </q-card>
        </q-expansion-item>

        <q-expansion-item
          expand-separator
          icon="add"
          :label="$t('my_points.reward_gift.expansion_item_title2')"
          @click="
            (isCompacted.descriptionDetails = !isCompacted.descriptionDetails),
              ableButtom2()
          "
        >
          <q-card>
            <q-card-section>
              <div
                class="modal-information-container-dropdown"
                v-show="isCompacted.descriptionDetails === false"
              >
                <div
                  class="
                    text-weight-bolder text-grey-8 text-uppercase text-justify
                    q-mb-sm
                  "
                >
                  Prazo:
                </div>
                <p class="q-mt-sm text-justify">
                  {{ descriptionDetails(itemSelected).prazo }}
                </p>
                <div
                  class="
                    text-weight-bolder text-grey-8 text-uppercase text-justify
                    q-mb-sm
                  "
                >
                  Validade:
                </div>
                <p class="q-mt-sm text-justify">
                  {{ descriptionDetails(itemSelected).validade }}
                </p>
                <div
                  class="
                    text-weight-bolder text-grey-8 text-uppercase text-justify
                    q-mb-sm
                  "
                >
                  Descrição:
                </div>
                <p class="q-mt-sm text-justify">
                  {{ descriptionDetails(itemSelected).descricao }}
                </p>

                <div
                  class="
                    text-weight-bolder text-grey-8 text-uppercase text-justify
                    q-mb-sm
                  "
                >
                  Utilização:
                </div>
                <p class="q-mt-sm text-justify">
                  {{ descriptionDetails(itemSelected).utilizacao }}
                </p>
              </div>
            </q-card-section>
          </q-card>
        </q-expansion-item>
      </q-card-section>

      <q-card-section
        v-if="ableSendButtomVerify()"
        class="
          justify-center
          q-ml-md q-mr-md q-mb-sm
          bg-red-2
          text-red-10 text-center
        "
      >
        <q-icon name="warning" style="font-size: 16pt" class="q-pr-sm" />
        <span
          v-html="
            $t('my_points.reward_gift.alert_to_show', {
              name: itemSelected.produto_nome.split(' -')[0],
            })
          "
        />
      </q-card-section>

      <q-card-section
        class="justify-center q-ml-md q-mr-md q-mb-sm bg-grey-2"
        style="border-radius: 10px"
      >
        <p class="q-mt-sm">
          <q-icon name="mail" style="font-size: 16pt" />
          {{ $t("my_points.reward_gift.confirm_email") }}
        </p>

        <p class="text-center text-weight-bolder">{{ emailHidden }}</p>
        <q-input outlined label="Email" dense v-model="email" lazy-rules />
        <div v-show="emailWrong" class="q-mt-sm row justify-center">
          <div class="text-red-7">
            <div role="alert">
              {{ $t("my_points.reward_gift.alerts.alert_email") }}
            </div>
          </div>
        </div>
        <div v-show="confirmationWrong" class="q-mt-sm row justify-center">
          <div class="text-red-7">
            <div role="alert">
              {{ $t("my_points.reward_gift.alerts.alert_check") }}
            </div>
          </div>
        </div>

        <div>
          <q-checkbox
            class="q-mt-sm"
            v-model="wasRead"
            :label="$t('my_points.reward_gift.confirm_check')"
          />
        </div>
      </q-card-section>
      <q-card-actions align="right" class="q-mb-md q-ml-md q-mr-md">
        <q-btn
          label="Enviar"
          color="dark"
          class="button-style"
          :disabled="ableSendButtomVerify()"
          @click="
            email === userEmail && wasRead === true
              ? (confirmationDialog = true)
              : setErrors()
          "
        />
        <q-btn
          label="Voltar"
          class="button-style"
          @click="
            () => {
              email = '';
              wasRead = false;
            }
          "
          v-close-popup
        />
      </q-card-actions>
    </q-card>
  </q-dialog>

  <div class="col-12 col-md-3">
    <v-card
      :title="item.fornecedor_nome"
      :img="getImages(item.imagens)"
      :description="item.fornecedor_nome"
      :category="item.categoria_nome"
      titleButton="SELECIONAR"
      @click="returnButtonEnable()"
      :value="toMoneyLabel(parseInt(item.preco))"
      :item="item"
      :data="data"
      v-on:openModal="openModal"
      v-on:openDetails="openDetails"
    />
  </div>
</template>
<script>
import VCard from "../../../components/v-card";
import { toMoneyLabel } from "@/shared/helpers/numbersManipulation";
import { ref } from "vue";
import { notifyError, notifySuccess } from "@/shared/helpers/notify";
import { useRouter } from "vue-router";
import { createNamespacedHelpers } from "vuex-composition-helpers";
const { useGetters } = createNamespacedHelpers("auth");
const { useActions } = createNamespacedHelpers("rescue_award");

export default {
  props: {
    item: {
      type: Object,
      required: true,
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
  components: {
    VCard,
  },
  setup(props) {
    const router = useRouter();

    let itemSelected = ref(null),
      isCompacted = ref({
        moreInformation: true,
        moreInformationAdditional: true,
        descriptionDetails: true,
      }),
      wasRead = ref(false);
    const dialog = ref(false),
      confirmationDialog = ref(false),
      email = ref(""),
      emailWrong = ref(false),
      confirmWrong = ref(false),
      confirmationWrong = ref(false),
      confirm = ref(""),
      { emailHidden, userEmail } = useGetters({
        emailHidden: "userEmailHidden",
        userEmail: "userEmail",
      }),
      { rescueReward, fetchReward } = useActions([
        "rescueReward",
        "fetchReward",
      ]);

    const openModal = (item) => {
      itemSelected.value = item;
      dialog.value = true;
    };

    const openDetails = (item) => {
      itemSelected.value = item;
      dialog.value = true;
    };

    const canRescueValue = () => props.data.amount >= props.data.min_value;

    const onButtonClick = () => {
      emailWrong.value = false;
      confirmWrong.value = false;
      confirmationWrong.value = false;

      if (email.value === userEmail.value && wasRead.value === true) {
        if (canRescueValue()) {
          let data = {
            partner_email: email.value,
            amount: parseFloat(itemSelected.value.preco_de),
            reward_option_id: props.data.option.reward_option_id,
            external_id: itemSelected.value.codigo,
            quantity: 1,
          };

          rescueReward(data)
            .then(() => {
              fetchReward();
            })
            .catch(() => notifyError())
            .finally(() => {
              notifySuccess();
              router.push({
                name: "my-points",
              });
            });
        }
      } else {
        if (email.value !== userEmail.value) {
          emailWrong.value = true;
          confirmationDialog.value = false;
        }
        if (wasRead.value === false) {
          confirmationWrong.value = true;
          confirmationDialog.value = false;
        }
      }
    };

    const setErrors = () => {
      if (email.value !== userEmail.value) emailWrong.value = true;
      if (wasRead.value === false) confirmationWrong.value = true;
      setTimeout(() => {
        emailWrong.value = false;
        confirmationDialog.value = false;
        confirmationWrong.value = false;
      }, 5000);
    };

    const informationAdditional = (info) => {
      let processedInfo = JSON.parse(info.informacoes_adicionais).Informacao;
      return processedInfo.slice(0, processedInfo.length / 2);
    };

    const descriptionDetails = (DescriptionDetails) =>
      JSON.parse(DescriptionDetails.detalhes_descricao);

    const setCheckbox1 = () => {
      wasRead.value = !wasRead.value;
    };

    const getImages = (images) => {
      if (images != null) return JSON.parse(images).g;
      return "/awards-icons/img_not_found.png";
    };

    const ableSendButtom = ref([true, true]);
    const ableButtom1 = () => {
      if (ableSendButtom.value[0] == true) ableSendButtom.value[0] = false;
    };
    const ableButtom2 = () => {
      if (ableSendButtom.value[1] == true) ableSendButtom.value[1] = false;
    };

    const ableSendButtomVerify = () =>
      ableSendButtom.value[0] == false && ableSendButtom.value[1] == false
        ? false
        : true;

    const returnButtonEnable = () => {
      ableSendButtom.value = [true, true];
    };

    return {
      isCompacted,
      openModal,
      onButtonClick,
      emailWrong,
      confirmationWrong,
      confirmWrong,
      dialog,
      confirmationDialog,
      userEmail,
      confirm,
      email,
      emailHidden,
      toMoneyLabel,
      openDetails,
      itemSelected,
      informationAdditional,
      descriptionDetails,
      wasRead,
      setCheckbox1,
      setErrors,
      getImages,
      ableButtom1,
      ableButtom2,
      ableSendButtom,
      returnButtonEnable,
      ableSendButtomVerify,
    };
  },
};
</script>
<style lang="scss" scoped>
.width-container {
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
</style>
