<template>
  <div>
    <hr class="q-my-md q-mx-xs" />
    <q-card-actions class="q-pa-none row items-center justify-between">
      <q-btn
        flat
        icon="logout"
        label="Sair"
        class="col-12 col-md-auto q-mb-sm text-red"
        v-close-popup
      />

      <!-- Espaço condicional para telas maiores -->
      <q-space v-if="$q.screen.gt.sm" />

      <!-- Botão 'Voltar', mostrado somente se `show_previous` for falso -->
      <q-btn
        v-if="!showPrevious"
        flat
        type="submit"
        label="Voltar"
        class="col-12 col-md-auto"
        @click="goToPreviousStep"
      />

      <!-- Botão 'Próximo', mostrado se `show_next` for verdadeiro -->
      <q-btn
        v-if="showNext"
        type="submit"
        color="black"
        label="Próximo"
        class="col-12 col-md-auto"
        @click="nextStep"
      />
    </q-card-actions>
  </div>
</template>

<script setup>
import { defineProps, defineEmits } from "vue";

defineProps({
  showNext: {
    type: Boolean,
    default: true,
  },
  showPrevious: {
    type: Boolean,
    equired: true,
  },
});

const emit = defineEmits(["next-step", "go-to-previous-step"]);

// Função para emitir o evento 'next-step'
const nextStep = () => emit("next-step");

// Função para emitir o evento 'go-to-previous-step'
const goToPreviousStep = () => emit("go-to-previous-step");
</script>
