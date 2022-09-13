<template>
  <div class="default-rounded bg-white q-pa-md default-shadow">
    <div class="row items-center  justify-center">
      <div class="width-fit-content-flex q-mr-lg">
        <q-item-label class="text-weight-medium"
          >Seu Perfil está quase completo</q-item-label
        >
        <q-list>
          <q-item-label header class="text-weight-medium"
            >Visite os campos a baixo também, e revise as informações para
            completa-lo</q-item-label
          >
          <q-item clickable>
            <q-item-section avatar>
              <q-icon color="indigo-9" name="account_balance" />
            </q-item-section>
            <q-item-section>Dados Bancários</q-item-section>
            <q-item-section side>
              <q-item-label caption>Contas&Pagamentos</q-item-label>
            </q-item-section>
          </q-item>
          <q-separator spaced inset="item" />
          <q-item clickable>
            <q-item-section avatar>
              <q-icon color="indigo-9" name="share" />
            </q-item-section>
            <q-item-section>Redes Sociais</q-item-section>
            <q-item-section side>
              <q-item-label caption>Compartilhados</q-item-label>
            </q-item-section>
          </q-item>
        </q-list>
      </div>
      <q-knob
        show-value
        font-size="16px"
        class="text-red q-ma-md"
        readonly
        v-model="value"
        size="80px"
        :thickness="0.05"
        color="blue"
        track-color="grey-3"
      >
        <q-item-label> %{{ value }} </q-item-label>
      </q-knob>
    </div>
  </div>
</template>

<script>
import { ref } from "vue";

export default {
  name: "ProfileProgress",

  setup() {
    return {
      value: ref(81),
    };
  },
};
</script>
