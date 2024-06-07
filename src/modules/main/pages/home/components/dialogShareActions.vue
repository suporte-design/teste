<template>
    <q-dialog ref="dialogRef" @hide="onDialogHide">
      <q-card class="q-dialog-plugin">
        <q-dialog-section>
         <div class="q-pa-md">
          <h4 class="text-white text-left q-ma-none" style="font-size: 1rem">Compartilhar em:</h4>
          <bar-share class="q-mb-sm q-mt-lg" title="" color="white" description="" :link="link_store.value[0]" />
         </div>
        </q-dialog-section>
        <q-card-actions align="right">
          <q-btn class="text-white" label="Cancelar" @click="onDialogCancel" />
        </q-card-actions>
      </q-card>
    </q-dialog>
  </template>
  <script setup>
  import { useDialogPluginComponent } from 'quasar'
  import { defineEmits, defineProps } from 'vue'
  import barShare from '../../../components/barShare.vue';

  defineProps({
    link_store: String,
  })

  defineEmits([
    ...useDialogPluginComponent.emits
  ]);
  
  const { dialogRef, onDialogHide, onDialogCancel } = useDialogPluginComponent();

  </script>
  <style scoped>
  .q-card {
    background: var(--flip-color-dark-1)
  }

  .q-btn {
    color: #fff;
  }
  </style>