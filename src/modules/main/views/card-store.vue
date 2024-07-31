<template>
  <div class="card-link">
    <span> {{ link_store }}</span>
  </div>
  <q-list style="min-width: 100px">

    <q-separator />

    <q-item
      tag="a"
      v-ripple
      clickable
      target="_blank"
      v-if="link_store"
      :href="link_store"
      active-class="menu-item-active"
    >
      <q-item-section>
        {{ $t("card_store_menu.open_on_new_window") }}
      </q-item-section>
      <q-item-section avatar>
        <q-icon name="open_in_new" size="1.2rem"/>
      </q-item-section>
    </q-item>
    <q-item
      tag="a"
      v-ripple
      clickable
      target="_blank"
      @click="qrcodeMyStore"
      active-class="menu-item-active"
    >
      <q-item-section>
        Qrcode da minha loja
      </q-item-section>
      <q-item-section avatar>
        <q-icon name="qr_code" size="1.2rem" />
      </q-item-section>
    </q-item>
  </q-list>
  <q-item-section class="q-pa-md">
    <q-item-label class="q-mb-lg">
      {{ $t("card_store_menu.share") }}
    </q-item-label>
    <bar-share title="" description="" :link="link_store" />
  </q-item-section>
</template>

<script setup>
import { defineProps } from 'vue'
import { useQuasar } from 'quasar';
import BarShare from "@/modules/main/components/barShare";
import QrcodeMyStore from "./qrcode-my-store.vue";

const props = defineProps({
  link_store: {
    required: true,
  },
  me_store_params: {
    type: Array,
    required: true,
  },
});

const $q = useQuasar();

const qrcodeMyStore = () => {
  $q.dialog({
    component: QrcodeMyStore,
    componentProps: {
      linkStore: props.link_store
    }
  }).onOk(() => {
    console.log('OK');
  }).onCancel(() => {
    console.log('Cancel');
  }).onDismiss(() => {
    console.log('Called on OK or Cancel');
  });
};
</script>

<style lang="scss" scoped>
.card-link {
  padding: 10px;
  display: flex;
  word-break: break-all;
  flex-wrap: nowrap;
  background: #2a2a2a;
  color: #9e9e9e;
  overflow: hidden;
  max-width: 270px;
}

.card-link span {
  white-space: nowrap; /* Impede que o texto quebre para a próxima linha */
  overflow-x: auto;
  display: inline-block;

}

.card-link span::-webkit-scrollbar {
  height: 6px;
}

.card-link .btn-qrcode {
  right: 0px;
  width: 3rem; /* Define a largura do botão */
  height: 2rem; /* Define a altura do botão */
  background: #2a2a2a;
  border-radius: 0px !important;
  position: absolute;
  top: 0.28rem;
  color: #bdc3c7;
  border-left: 1px solid #878a8b;
}
</style>
