<template>
  <q-dialog v-model="confirmationDialog">
    <q-card style="width: 75%; height: 300px; background-color: #fff">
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
    <q-card class="modal-confirmation-rescue-award">
      <q-card-section
        class="modal-rescue-award-container hidden-on-desktop"
        style="padding: 1rem 3rem 0"
      >
        <img src="../assets/icons/go-back-icon.svg" @click="dialog = !dialog" />
      </q-card-section>
      <q-card-section class="modal-rescue-award-container">
        <span class="modal-title-rescue-award">
          {{ itemSelected.produto_nome.split(" -")[0] }}
        </span>
      </q-card-section>
      <q-card-section class="modal-rescue-award-container hidden-on-desktop">
        <span class="modal-title-rescue-award">
          {{ toMoneyLabel(parseInt(itemSelected.preco)) }}
        </span>
      </q-card-section>
      <q-card-section
        class="modal-rescue-award-container modal-rescue-award-container-info"
      >
        <div class="modal-img-rescue-award-container">
          <img :src="JSON.parse(itemSelected.imagens).g" alt="" />
        </div>
        <div
          class="
            modal-rescue-award-container-subtitle-group
            column
            justify-start
            items-start
          "
        >
          <span class="q-mb-lg modal-rescue-award-subtitle hidden-on-mobile">
            Voucher de R$ {{ toMoneyLabel(parseInt(itemSelected.preco)) }}
          </span>
          <span class="q-mb-lg modal-rescue-award-subtitle hidden-on-mobile">{{
            itemSelected.categoria_nome
          }}</span>
          <div
            class="
              modal-rescue-award-description-container
              flex
              items-start
              q-m-x-auto
            "
          >
            <span>
              {{
                isCompacted.moreInformation === true
                  ? itemSelected.descricao.substr(0, 250) + "..."
                  : itemSelected.descricao
              }}
            </span>
          </div>
          <span
            v-if="isCompacted.moreInformation"
            @click="isCompacted.moreInformation = !isCompacted.moreInformation"
            class="show-more-btn hidden-on-desktop"
          >
            {{ "VER MAIS" }}
          </span>
          <span
            v-else
            @click="isCompacted.moreInformation = !isCompacted.moreInformation"
            class="show-more-btn hidden-on-desktop"
          >
            {{ "VER MENOS" }}
          </span>
          <span
            v-if="isCompacted.moreInformation"
            @click="isCompacted.moreInformation = !isCompacted.moreInformation"
            class="show-more-btn hidden-on-mobile"
          >
            {{ "Mais informações" }}
          </span>
          <span
            v-else
            @click="isCompacted.moreInformation = !isCompacted.moreInformation"
            class="show-more-btn hidden-on-mobile"
          >
            {{ "Menos informações" }}
          </span>
        </div>
      </q-card-section>
      <q-card-section
        class="row items-start justify-start modal-rescue-award-container"
      >
        <div
          class="row justify-start items-start width-79"
          @click="
            isCompacted.moreInformationAdditional =
              !isCompacted.moreInformationAdditional
          "
        >
          <span class="q-mb-lg subtitle-dropdown-blue"
            >Informações adicionais</span
          >
          <img
            class="q-ml-md"
            style="margin-top: 0.3rem"
            src="../assets/icons/down-arrow-blue-icon.svg"
          />
        </div>
        <div
          class="modal-information-container-dropdown"
          v-for="info in informationAdditional(itemSelected)"
          :key="info.chave"
          v-show="isCompacted.moreInformationAdditional === false"
        >
          <span class="information-added-text information-added-title">{{
            info.chave
          }}</span>
          <span class="information-added-text">{{ info.valor }}</span>
        </div>
        <div
          class="row items-start width-79"
          @click="
            isCompacted.descriptionDetails = !isCompacted.descriptionDetails
          "
        >
          <span class="q-mb-lg subtitle-dropdown-blue"
            >Detalhes da descrição</span
          >
          <img
            class="q-ml-md"
            style="margin-top: 0.3rem"
            src="../assets/icons/down-arrow-blue-icon.svg"
          />
        </div>
        <div
          class="modal-information-container-dropdown"
          v-show="isCompacted.descriptionDetails === false"
        >
          <span class="information-added-text information-added-title"
            >Prazo: </span
          ><span class="information-added-text">{{
            descriptionDetails(itemSelected).prazo
          }}</span>
          <span class="information-added-text information-added-title"
            >Validade: </span
          ><span class="information-added-text">{{
            descriptionDetails(itemSelected).validade
          }}</span>
          <span class="information-added-text information-added-title"
            >Descrição: </span
          ><span class="information-added-text">{{
            descriptionDetails(itemSelected).descricao
          }}</span>
          <span class="information-added-text information-added-title"
            >Utilização: </span
          ><span class="information-added-text">{{
            descriptionDetails(itemSelected).utilizacao
          }}</span>
        </div>
      </q-card-section>
      <q-card-section
        class="row items-start justify-start modal-rescue-award-container"
      >
        <div class="card-confirmation-terms-rescue-gift-card">
          <div class="row justify-start items-start">
            <img class="q-mr-sm" src="../assets/icons/mail-icon.svg" />
            <span class="q-mt-sm">Confirme seu e-mail cadastral</span>
          </div>
          <span class="email-hidden">{{ emailHidden }}</span>
          <q-input
            class="modal-rescue-award-input-email"
            filled
            label="Email"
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
          <label class="label-checkbox-confirmation-terms"
            ><input
              class="confirmation-checkbox"
              type="checkbox"
              @click="setCheckbox1()"
              v-model="wasRead"
            />
            Eu li e concordo com as regras estipuladas pelo parceiro.</label
          >
          <label class="label-checkbox-confirmation-terms"
            ><input
              class="confirmation-checkbox"
              type="checkbox"
              @click="setCheckbox2()"
              v-model="itWasAgreed"
            />
            Eu li e concordo com os termos de uso da plataforma Flip.net</label
          >
          <q-btn
            class="modal-rescue-award-btn modal-rescue-award-btn-dark"
            label="Enviar"
            @click="
              email === userEmail && wasRead === true && itWasAgreed === true
                ? openConfirmationDialog()
                : setErrors()
            "
          />
          <q-btn
            class="
              modal-rescue-award-btn modal-rescue-award-btn-light
              margin-left-1rem
            "
            style="margin-left: 2rem"
            label="Voltar"
            @click="
              () => {
                email = '';
                wasRead = false;
                itWasAgreed = false;
              }
            "
            v-close-popup
          />
        </div>
      </q-card-section>
    </q-card>
  </q-dialog>

  <v-card
    :title="item.fornecedor_nome"
    :img="getImages(item.imagens)"
    :description="item.descricao"
    titleButton="SELECIONE"
    :value="toMoneyLabel(parseInt(item.preco))"
    :item="item"
    :data="data"
    v-on:openModal="openModal"
    v-on:openDetails="openDetails"
  >
  </v-card>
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
      wasRead = ref(false),
      itWasAgreed = ref(false);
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

      if (
        email.value === userEmail.value &&
        wasRead.value === true &&
        itWasAgreed.value === true
      ) {
        if (canRescueValue()) {
          let data = {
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
        if (wasRead.value === false || itWasAgreed.value === false) {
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
      if (wasRead.value === false || itWasAgreed.value === false) {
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

    function setCheckbox2() {
      itWasAgreed.value = !itWasAgreed.value;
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
      itWasAgreed,
      setCheckbox1,
      setCheckbox2,
      setErrors,
      getImages,
    };
  },
};
</script>
<style lang="scss" scoped>
.modal-rescue-award-container-info {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
}

.modal-confirmation-rescue-award {
  width: 100vw;
  height: 100vh;
  min-height: 100vh;
  padding-bottom: 0.5rem;
  background-color: #efefef;
  position: absolute;
  top: 0;
  left: 0;
}

.modal-rescue-award-container {
  width: 100%;
  padding: 1rem 0 0 0;
}

.hidden-on-desktop {
  opacity: 1;
  position: relative;
}

.hidden-on-mobile {
  opacity: 0;
  position: absolute;
}

.modal-title-rescue-award {
  font-size: 1rem;
  font-weight: bold;
  text-align: center;
  display: block;
  margin: 0;
}

.modal-img-rescue-award-container {
  width: 70%;
  border-radius: 12px;
  margin-bottom: 2rem;
  img {
    width: 100%;
  }
}

.modal-rescue-award-container-subtitle-group {
  width: 80%;
  display: block;
  padding: 0 0 0 2rem;
}

.modal-rescue-award-subtitle {
  display: block;
  font-weight: bold;
}

.modal-rescue-award-subtitle:nth-child(1) {
  font-size: 1rem !important;
}

.modal-rescue-award-subtitle:nth-child(2) {
  font-size: 1rem !important;
  color: #1165d4;
}

.modal-rescue-award-description-container {
  width: 90%;
  padding: 0 0 0 0;
  font-size: 1rem;
  text-align: justify;
}

.show-more-btn {
  padding: 0.2rem 0;
  font-size: 1rem;
  display: block;
  text-align: center;
  color: #1165d4;
  text-decoration: none;
}

.width-79 {
  width: 79%;
  margin: 0 auto;
  justify-content: space-between;
}

.information-added-text {
  display: block;
  width: 80%;
  margin: 1rem 0;
  font-size: 1rem;
}

.information-added-title {
  font-size: 1.2rem;
  font-weight: bold;
}

.subtitle-dropdown-blue {
  display: block;
  font-size: 1rem;
  font-weight: bold;
  color: #1165d4;
}

.modal-information-container-dropdown {
  width: 100%;
  padding: 0.2rem 0 0 3rem;
  display: block;
}

.card-confirmation-terms-rescue-gift-card {
  width: 80%;
  background-color: #fff;
  padding: 1rem 0.5rem;
  margin: 0 auto;
  .email-hidden {
    padding: 0;
    font-size: 1rem;
    font-weight: bold;
    display: block;
    text-align: center;
    margin: 1rem 0;
  }
  div span {
    padding: 0 0 1rem 0;
    text-align: left;
    margin: 0;
  }
}

.modal-rescue-award-input-email {
  width: 95%;
  margin: 0 auto 1rem;
  background-color: #fff;
  border: 1px solid #00000077;
  box-shadow: inset 0 0 1px 1px #00000044;
  border-radius: 8px;
  &::placeholder {
    text-align: center;
    font-size: 1.1rem;
    font-weight: 600;
    color: #00000077;
  }
}

.label-checkbox-confirmation-terms {
  padding: 0 0 1rem 1rem;
  font-size: 0.9rem;
  display: block;
}

.confirmation-checkbox {
  width: 4.5vw;
  height: 4.5vw;
  margin-right: 1rem;
  margin-top: 0.2rem;
}

.modal-rescue-award-btn {
  width: 40%;
  height: 25px;
  border-radius: 5px;
  font-size: 0.8rem;
}

.modal-rescue-award-btn-dark {
  margin-left: 1rem;
  border: none;
  background-color: #000;
  color: #fff;
}

.modal-rescue-award-btn-light {
  border: 1px solid grey;
  background-color: #fff;
  color: #000;
}

.margin-right-1rem {
  margin-right: 1rem;
}

.margin-left-1rem {
  margin-left: 1rem;
}

.text-confirmation-rescue-gift-card {
  width: 100%;
  display: block;
  text-align: center;
  font-weight: 400;
  font-size: 1rem;
}

.text-confirmation-rescue-gift-card:nth-child(3) {
  margin-bottom: 2rem;
}

@media (min-width: 500px) {
  .modal-confirmation-rescue-award {
    width: 80vw;
    height: 80vh;
    min-height: 80vh;
    padding-bottom: 3rem;
    position: relative;
  }

  .hidden-on-desktop {
    opacity: 0;
    position: absolute;
  }

  .hidden-on-mobile {
    opacity: 1;
    position: relative;
  }

  .modal-rescue-award-container-info {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: flex-start;
  }
}

@media (min-width: 1200px) {
  .modal-confirmation-rescue-award {
    width: 90vw;
    min-width: 90vw;
    height: 93vh;
    min-height: 93vh;
    padding-bottom: 3rem;
    position: relative;
  }

  .modal-rescue-award-container {
    width: 100%;
    padding: 2rem 0 0 18%;
  }

  .modal-title-rescue-award {
    font-size: 1.8rem;
    text-align: left;
    display: inline;
    margin: 0;
  }

  .modal-img-rescue-award-container {
    width: 20%;
    height: 180px;
    border-radius: 12px;
    img {
      width: 100%;
    }
  }

  .modal-rescue-award-container-subtitle-group {
    width: 80%;
    display: block;
    padding: 0 0 0 2rem;
  }

  .modal-rescue-award-subtitle {
    display: block;
    font-weight: bold;
  }

  .modal-rescue-award-subtitle:nth-child(1) {
    font-size: 1.6rem;
  }

  .modal-rescue-award-subtitle:nth-child(2) {
    font-size: 1.4rem;
    color: #1165d4;
  }

  .modal-rescue-award-description-container {
    width: 78%;
    padding: 0 1rem 0 0;
    font-size: 1.2rem;
    text-align: justify;
  }

  .show-more-btn {
    padding: 0.2rem 0;
    font-size: 1.2rem;
    text-align: left;
    text-decoration: underline;
  }

  .width-79 {
    width: 79%;
    margin: 0;
    justify-content: flex-start;
  }

  .information-added-text {
    display: block;
    width: 80%;
    margin: 1rem 0;
    font-size: 1.2rem;
  }

  .information-added-title {
    font-size: 1.4rem;
    font-weight: bold;
  }

  .subtitle-dropdown-blue {
    display: block;
    font-size: 1.4rem;
    font-weight: bold;
    color: #1165d4;
  }

  .modal-information-container-dropdown {
    width: 100%;
    padding: 0.2rem 0;
    display: block;
  }

  .card-confirmation-terms-rescue-gift-card {
    width: 80%;
    padding: 1.5rem 3rem;
    margin: 0;
    .email-hidden {
      padding: 0 0 1rem 1rem;
      font-size: 1.2rem;
      font-weight: bold;
      display: block;
    }
    div span {
      display: inline;
      padding: 0 0 1rem 0;
      font-size: 1.4rem;
      text-align: left;
      margin: 0;
    }
  }

  .modal-rescue-award-input-email {
    margin: 0 0 1rem 0;
    background-color: #fff !important;
    border: 2px solid #00000077;
    box-shadow: inset 0 0 3px 3px #00000044;
    &::placeholder {
      text-align: center;
      font-size: 1.1rem;
      font-weight: 600;
      color: #00000077;
    }
  }

  .label-checkbox-confirmation-terms {
    padding: 0 0 1rem 1rem;
    font-size: 1.2rem;
    display: block;
  }

  .confirmation-checkbox {
    width: 1.5vw;
    height: 1.5vw;
    margin-right: 1rem;
    margin-top: 0.2rem;
  }

  .modal-rescue-award-btn {
    width: 25%;
    height: 30px;
    border-radius: 8px;
    font-size: 1.2rem;
  }

  .modal-rescue-award-btn-dark {
    margin-left: 0;
    border: none;
    background-color: #000;
    color: #fff;
  }

  .modal-rescue-award-btn-light {
    border: 1px solid grey;
    background-color: #fff;
    color: #000;
  }

  .margin-right-1rem {
    margin-right: 1rem;
  }

  .margin-left-1rem {
    margin-left: 1rem;
  }

  .text-confirmation-rescue-gift-card {
    width: 100%;
    display: block;
    text-align: center;
    font-weight: 400;
    font-size: 1.4rem;
  }
}
</style>
