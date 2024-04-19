<template>
  <q-dialog id="dialog-pwa" :position="props.position ? `${props.position}` : undefined" ref="dialogRef" 
  @hide="onDialogHide" persistent>
    <q-card class="q-dialog-plugin">
      <q-btn class="q-dialog-close-button q-ma-xs text-capitalize" flat v-if="props.position" 
      @click="dialogClose">
        Fechar
      </q-btn>
      <q-card-section>
        <img :src="flipLogo" width="70px" class="flex q-my-0 q-mx-auto">
        <h6 class="text-h6 text-center q-my-sm">
          <span v-if="props.position" class="text-weight-bolder">
            {{  $t("pwa.modal.title") }}
          </span>
          <span v-else class="text-weight-bolder">
            Novidade
          </span>
        </h6>
        <h4 class="text-subtitle1 text-weight-light text-center q-mt-none q-mb-sm" v-if="props.position">
          {{  $t("pwa.modal.apple.message") }}
        </h4>
      </q-card-section>

      <q-card-section class="q-pt-none">
        <p v-if="props.position">
          <q-list bordered padding>
            <q-item-label header>Como instalar?</q-item-label>
      
            <q-item>
              <q-item-section avatar>
               1º
              </q-item-section>
              <q-item-section>
                <div>{{ $t("pwa.modal.apple.installation_steps.one") }}</div>
                <img :src="appleConfigs" width="24px"/>
              </q-item-section>
            </q-item>

            <q-item>
              <q-item-section avatar>
               2º
              </q-item-section>
              <q-item-section>
                <div>{{ $t("pwa.modal.apple.installation_steps.two") }}</div>
              </q-item-section>
            </q-item>
          </q-list>
        </p>
        <p v-else class="q-mx-md q-mb-none q-pl-sm text-subtitle1 text-weight-light">
          {{ $t("pwa.modal.windows_android.message") }}
        </p>
      </q-card-section>
      <q-card-section class="row justify-center" v-if="!statusDialogInLocalStorage()">
        <q-checkbox v-model="pwaCheckbox" dense label="Não exibir novamente" color="dark" />
      </q-card-section>
      <q-card-actions align="right" v-if="!props.position">
        <q-btn no-caps unelevated class="no-shadow" label="Cancelar" @click="dialogClose" />
        <q-btn no-caps :ripple="{ center: true }" class="flip-bg-secondary q-px-md text-white" 
        label="Instalar" @click="installPWA" rounded/> 
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>
<script setup>
import { useDialogPluginComponent } from 'quasar'
import { defineEmits, defineProps, ref, watch } from 'vue'
import flipLogo from '@/assets/flip-icon.png';
import appleConfigs from '@/assets/icons/apple-configs.png';

const pwaCheckbox = ref(false);

watch(pwaCheckbox, (newValue) => {
  localStorage.setItem('not-display-pwa-icon', newValue)
})

const props = defineProps({
  install: {
    type: Function,
    required: true
  },
  position: {
    type: String,
  }
})

defineEmits([
  ...useDialogPluginComponent.emits
])

const { dialogRef, onDialogHide, onDialogCancel } = useDialogPluginComponent();

const statusDialogInLocalStorage = () => {
  const status = localStorage.getItem('not-display-pwa-icon')

  return status && status == 'true'
}

const dialogClose = () => {
  if ( statusDialogInLocalStorage() ) {
    const elementIconPwa = document.getElementById('floating-button-pwa')

    if ( elementIconPwa ) elementIconPwa.remove();
  }

  onDialogCancel()
}

const installPWA = () => {
  props.install()
  onDialogCancel()
}
</script>
<style scoped>
  .q-card__actions button:last-child {
    padding: 0px 24px !important;
  }

  .q-list .q-item .q-item__section:first-child {
    min-width: fit-content;
  }

  .q-list .q-item .q-item__section:last-child {
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: start;
    gap: .4rem;
  }

  .q-list .q-item .q-item__section--side {
    padding-right: 8px;
  }

  .q-dialog-close-button {
    display: flex;
    margin-left: auto;
  }
</style>
<style>
  body.platform-ios #dialog-pwa .q-dialog__inner {
    margin: 1.5rem !important;
  }

  body.platform-ios #dialog-pwa .q-dialog__inner::after {
    content: '';
    position: absolute;
    bottom: -20px;
    left: 50%;
    width: 0;
    height: 0;
    border-left: 15px solid transparent;
    border-right: 15px solid transparent;
    border-top: 20px solid #fff;
    transform: translateX(-50%);
  }

  body.platform-ios #dialog-pwa .q-dialog__inner .q-card {
    border-radius: var(--flip-border-radius);
    box-shadow: none;
  }

  body.desktop #dialog-pwa .q-dialog__inner .q-card__actions,
  body.platform-android #dialog-pwa .q-dialog__inner .q-card__actions {
    padding: 16px;
  }
</style>