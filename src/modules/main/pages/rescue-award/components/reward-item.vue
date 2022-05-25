<template>
  <q-dialog v-model="confirmationDialog">
    <q-card style="width: 75%; padding-bottom: 2rem; background-color: #fff">
      <div class="row justify-center" style="width: 100%; padding-top: 2rem">
        <img src="../assets/icons/present-icon.svg" alt="" style="width: 20%" />
      </div>
      <div class="row justify-center" style="width: 100%">
        <span class="text-confirmation-rescue-gift-card"
          >Essa ação é irreversível tem certeza</span
        >
        <span class="text-confirmation-rescue-gift-card"
          >que deseja continuar com a</span
        >
        <span class="text-confirmation-rescue-gift-card">solicitação?</span>
      </div>
      <q-card-actions
        class="row justify-center"
        style="width: 100%; padding-top: 1rem"
      >
        <q-btn
          class="
            modal-rescue-award-btn modal-rescue-award-btn-dark
            margin-right-1rem
          "
          label="Confirmar"
          @click="onButtonClick"
        />
        <q-btn
          class="
            modal-rescue-award-btn modal-rescue-award-btn-light
            margin-left-1rem
          "
          label="Cancelar"
          v-close-popup
        />
      </q-card-actions>
    </q-card>
  </q-dialog>

  <q-dialog v-model="dialog">
    <q-card class="width-container">
      <q-card-section class="">
        <div class="row">
          <div class="col-md-4 image-align">
            <img
              :src="JSON.parse(itemSelected.imagens).g"
              class="image-width"
            />
          </div>
          <div class="col-md-8">
            <div class="column justify-start items-start">
              <span
                class="
                  q-mb-lg
                  hidden-on-mobile
                  text-uppercase text-weight-bolder text-grey-8
                "
              >
                Voucher de R$ {{ toMoneyLabel(parseInt(itemSelected.preco)) }}
              </span>
              <span class="text-weight-bolder text-uppercase text-grey-8">
                {{ itemSelected.produto_nome.split(" -")[0] }}
              </span>
              <span class="q-mb-lg text-weight-bolder">{{
                itemSelected.categoria_nome
              }}</span>

              <div class="text-justify">
                {{
                  isCompacted.moreInformation === true
                    ? itemSelected.descricao.substr(0, 150) + "..."
                    : itemSelected.descricao
                }}
              </div>

              <span
                v-if="isCompacted.moreInformation"
                @click="
                  isCompacted.moreInformation = !isCompacted.moreInformation
                "
                class="text-blue-8 text-uppercase text-weight-bolder"
              >
                {{ "Ver mais" }}
              </span>
              <span
                v-else
                @click="
                  isCompacted.moreInformation = !isCompacted.moreInformation
                "
                class="text-blue-8 text-uppercase text-weight-bolder"
              >
                {{ "Ver menos" }}
              </span>
            </div>
          </div>
        </div>

        <q-expansion-item
          class="q-mt-sm"
          expand-separator
          icon="add"
          label="INFORMAÇÕES ADICIONAIS"
          style="margin-top: -1em"
          @click="
            isCompacted.moreInformationAdditional =
              !isCompacted.moreInformationAdditional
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
          icon="info"
          label="DETALHES DA DESCRIÇÃO"
          @click="
            isCompacted.descriptionDetails = !isCompacted.descriptionDetails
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
        class="justify-center q-ml-sm q-mr-sm q-mb-sm"
        style="border: 1px solid black; margin-top: -0.5em"
      >
        <p class="q-mt-sm">
          <q-icon name="mail" style="font-size: 16pt" /> Confirme seu e-mail
          cadastral
        </p>

        <p class="text-center text-weight-bolder">{{ emailHidden }}</p>
        <q-input
          outlined
          label="Email"
          align-center
          dense
          v-model="email"
          lazy-rules
        />
        <div v-show="emailWrong" class="q-mt-sm row justify-center">
          <div class="text-red-7">
            <div role="alert">Email não confere!</div>
          </div>
        </div>
        <div v-show="confirmationWrong" class="q-mt-sm row justify-center">
          <div class="text-red-7">
            <div role="alert">Você precisa confirmar os termos</div>
          </div>
        </div>

        <div>
          <q-checkbox
            v-model="wasRead"
            label="Eu li e concordo com as regras estipuladas pelo parceiro."
          />
        </div>

        <q-card-actions align="right">
          <q-btn
            label="Enviar"
            color="dark"
            @click="
              email === userEmail && wasRead === true
                ? openConfirmationDialog()
                : setErrors()
            "
          />
          <q-btn
            label="Voltar"
            @click="
              () => {
                email = '';
                wasRead = false;
              }
            "
            v-close-popup
          />
        </q-card-actions>
      </q-card-section>
    </q-card>
  </q-dialog>

  <div class="col-md-3">
    <v-card
      :title="item.fornecedor_nome"
      :img="getImages(item.imagens)"
      :description="item.descricao"
      titleButton="SELECIONAR"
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
      { rescueReward } = useActions(["rescueReward"]);

    const router = useRouter();

    function openModal(item) {
      itemSelected.value = item;
      dialog.value = true;
    }

    function openDetails(item) {
      itemSelected.value = item;
      dialog.value = true;
    }

    function openConfirmationDialog() {
      confirmationDialog.value = true;
    }

    function canRescueValue() {
      return props.data.amount >= props.data.min_value;
    }

    function onButtonClick() {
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
              notifySuccess();
              router.push({
                name: "my-points",
              });
            })
            .catch(() => notifyError());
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
    }

    function setErrors() {
      if (email.value !== userEmail.value) {
        emailWrong.value = true;
        confirmationDialog.value = false;
      }

      if (wasRead.value === false) {
        confirmationWrong.value = true;
        confirmationDialog.value = false;
      }

      setTimeout(() => {
        emailWrong.value = false;
        confirmationDialog.value = false;
        confirmationWrong.value = false;
        confirmationDialog.value = false;
      }, 3000);
    }

    function informationAdditional(info) {
      let processedInfo = JSON.parse(info.informacoes_adicionais).Informacao;
      processedInfo = processedInfo.slice(0, processedInfo.length / 2);
      return processedInfo;
    }

    function descriptionDetails(DescriptionDetails) {
      return JSON.parse(DescriptionDetails.detalhes_descricao);
    }

    function setCheckbox1() {
      wasRead.value = !wasRead.value;
    }

    const getImages = (images) => {
      if (images != null) {
        let image = JSON.parse(images);
        return image.g;
      }
    };

    return {
      isCompacted,
      openModal,
      openConfirmationDialog,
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
  width: 80%;
}
.confirm-area {
  border: 1px solid black;

  padding: 2em;
}

@media (max-width: 1284px) {
  .width-container {
    max-width: 100vw;
  }
  .image-align {
    text-align: center;
  }
}
</style>
