<template>
  <q-intersection transition="slide-left">
    <div class="q-gutter-sm">
      <div class="text-h6 text-center">
        {{ $t("forms.tips.how_do_you_identify") }}
      </div>
      <q-list>
        <q-item
          v-for="(type, i) in partnerTypes"
          :key="i"
          v-ripple
          class="q-mt-sm q-pt-md q-pb-md"
          style="border: 1px solid rgb(139, 139, 139); border-radius: 10px;"
        >
          <q-item-section avatar top>
            <q-radio
              left-label
              v-model="partner_type"
              :val="type.id"
              color="grey-8"
            />
          </q-item-section>
          <q-item-section>
            <q-item-label>{{ type.singular_name }}</q-item-label>
            <q-item-label caption class="text-justify">
              {{ type.description }}
            </q-item-label>
          </q-item-section>
        </q-item>
      </q-list>
    </div>
    <q-btn
      outline
      color="white"
      @click="onSubmit"
      :label="$t('login.signUp.next')"
      class="width-100 bg-grey-10 q-mt-lg q-pa-sm q-pr-lg q-pl-lg"
    />
  </q-intersection>
</template>

<script>
import { notifyError } from "@/shared/helpers/notify";
import { ref } from "vue";

export default {
  name: "formStepThree",

  emits: ["finished", "return"],

  props: {
    partnerTypes: {
      require: true,
      type: Array,
    },
  },

  setup(props, root) {
    const partner_type = ref(0);

    const onSubmit = () => {
      if (partner_type.value === 0) {
        notifyError("Por favor, selecione uma opção");
        return;
      }

      root.emit("finished", {
        data: {
          partner_type_id: partner_type.value,
        },
        goTo: 4,
      });
    };

    const returnForm = () => root.emit("return");

    return {
      partner_type,
      onSubmit,
      returnForm,
    };
  },
};
</script>
