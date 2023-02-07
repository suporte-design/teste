<template>
  <q-dialog v-model="dialog">
    <q-card>
      <q-card-section class="row justify-center">
        <q-img :src="item.image"></q-img>
      </q-card-section>

      <q-card-section class="q-pt-none q-mb-lg column items-center">
        <p>{{ $t("my_points.reward_item_more.warning_invited_gift") }}</p>
        <p>
          <strong>{{ emailHidden }}</strong>
        </p>
        <q-input
          filled
          label="E-mail"
          dense
          v-model="email"
          lazy-rules
          :style="{ width: '300px' }"
        />
        <div v-show="emailWrong" class="q-mt-sm row justify-center">
          <div class="text-red-7">
            <div role="alert">
              {{ $t("my_points.reward_item_more.warning_invalid_email") }}
            </div>
          </div>
        </div>
      </q-card-section>
      <ul class="q-mb-lg">
        <li>{{ $t("my_points.reward_item_more.warning_action") }}</li>
        <li>
          {{ $t("my_points.reward_item_more.warning_gift_send") }}<br />
          <strong>
            {{ $t("my_points.reward_item_more.warning_voucher_acess") }}</strong
          >
        </li>
        <li>
          {{ $t("my_points.reward_item_more.warning_security_email_postal") }}
        </li>
        <li>
          {{ $t("my_points.reward_item_more.warning_security_gift") }}
        </li>
      </ul>
      <q-card-section class="q-pt-none column items-center q-mb-lg q-mt-lg">
        <p>{{ $t("my_points.reward_item_more.type_agree") }}</p>
        <q-input
          filled
          label="'Aceito'"
          dense
          v-model="confirm"
          lazy-rules
          :style="{ width: '300px' }"
        />
        <div v-show="confirmWrong" class="q-mt-sm row justify-center">
          <div class="text-red-7">
            <div role="alert">
              {{ $t("my_points.reward_item_more.warning_agree_incorrect") }}
            </div>
          </div>
        </div>
      </q-card-section>
      <q-card-actions align="center" class="text-primary">
        <q-btn color="dark" :label="$t('global.send')" @click="onButtonClick" />
        <q-btn color="dark" :label="$t('global.cancel')" v-close-popup />
      </q-card-actions>
    </q-card>
  </q-dialog>
  <div class="reward-more-item default-rounded">
    <p class="title">{{ item.title }}</p>
    <q-img :src="item.image" />
    <p class="price text-subtitle1">
      <span>{{ $t("my_points.reward_item_more.value_name") }}</span
      ><span> {{ toMoneyLabel(option.value) }}</span>
    </p>
    <p class="tax text-subtitle1" v-if="false">
      <span>{{ $t("my_points.reward_item_more.fee") }}</span>
      <span>{{ $t("my_points.reward_item_more.value") }}</span>
    </p>
    <q-btn @click="openModal" color="white" label="Selecione" flat />
  </div>
</template>

<script>
import { toMoneyLabel } from "@/shared/helpers/numbersManipulation";
import { createNamespacedHelpers } from "vuex-composition-helpers";
import { ref } from "vue";

const { useGetters } = createNamespacedHelpers("auth");

export default {
  name: "RewardItemMore",

  props: {
    item: {
      type: Object,
      required: true,
    },
    option: {
      type: Object,
      required: true,
    },
  },

  setup(props, root) {
    const dialog = ref(false),
      email = ref(""),
      emailWrong = ref(false),
      confirmWrong = ref(false),
      confirm = ref(""),
      { emailHidden, userEmail } = useGetters({
        emailHidden: "userEmailHidden",
        userEmail: "userEmail",
      }),
      openModal = () => {
        dialog.value = true;
      },
      onButtonClick = () => {
        emailWrong.value = false;
        confirmWrong.value = false;
        if (
          email.value === userEmail.value &&
          confirm.value.toLowerCase() === "aceito"
        ) {
          root.emit("selected", { ...props.item });
        } else {
          if (email.value !== userEmail.value) emailWrong.value = true;

          if (confirm.value.toLowerCase() !== "aceito")
            confirmWrong.value = true;
        }
      };

    return {
      email,
      dialog,
      confirm,
      userEmail,
      emailWrong,
      emailHidden,
      toMoneyLabel,
      confirmWrong,
      openModal,
      onButtonClick,
    };
  },
};
</script>

<style lang="scss" scoped>
.q-img {
  max-width: 120px;
}
.reward-more-item {
  width: 150px;
  overflow: hidden;
  padding: 0;
  background: white;
  margin: 10px;
  text-align: center;
  box-shadow: 0 0 1px 0px #dadada;
  .title {
    font-weight: 500;
    color: #3b3b3b;
    margin-top: 10px;
    margin-bottom: 5px;
  }
  .price {
    margin-top: 5px;
    font-size: 0.9em;
    color: #3b3b3b;
    margin-bottom: 0;
  }
  .tax {
    font-size: 0.8em;
    margin-bottom: 10px;
    color: #707070;
  }
  button {
    width: 100%;
    background: #767676;
    border-radius: 0;
    transition: 0.5s all linear;
    &:hover {
      background: #3b3b3b;
    }
  }
}
</style>
