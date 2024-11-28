<template>
    <q-btn 
        @click="goToCreateStore"
        class="btn-influencer" 
        label="Quero criar minha loja" flat
        :class="{ 'lp-centralized': isLPCentralized }"
    />
</template>
<script setup>
import { defineProps } from 'vue';

defineProps({
    ecommCustomization: {
        type: Object,
        required: true
    },
    isLPCentralized: {
        type: Boolean,
    },
    goToCreateStore: {
        type: Function,
        required: true
    }
})
</script>
<style scoped>
.btn-influencer {
    color: #3d4c5f;
    border-radius: 6px;
    font-size: clamp(11px, 3.5vw, 13px);
    text-transform: initial;
    border: 1px solid #cbd5e1;
    box-shadow: 0 0 #0000,0 0 #0000,0 1px 2px 0 rgba(18,18,23,0.05);
    display: flex;
    justify-content: center;
    margin: 0 auto;
    padding: 4px 32px;
    transition: 250ms all both
}

.btn-influencer:hover {
    background-color: #f8fafc
}

@media ( min-width: 768px ) {
    .btn-influencer.lp-centralized {
        margin-left: 2rem;
    }
}
</style>