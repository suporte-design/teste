<template>
    <p v-if="errorMessage" class="error-message">
        <b>Houve um erro:</b> {{ errorMessage }}
    </p>
</template>
<script setup>
import { defineProps } from 'vue';

defineProps({
    errorMessage: {
        required: true,
        type: String
    }
})
</script>
<style scoped>
  .error-message {
    background-color: rgba(214, 48, 49,1.0);
    border-radius: 8px;
    color: #fff;
    width: fit-content;
    padding: 12px;
    margin-top: 12px;
    font-size: clamp(11px, 3.5vw, 12px);
  }
</style>