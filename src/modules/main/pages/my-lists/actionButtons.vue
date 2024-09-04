<template>
    <div class="row">
        <q-btn color="primary" size="md">
            <q-icon name="open_in_new" size="1rem" />
            <span class="q-ml-xs">Ver minha página</span>
        </q-btn>
        <q-btn color="primary" size="md" @click="addFavorites">
            <q-icon name="favorite" size="1rem" />
            <span class="q-ml-xs">Adicionar favoritos</span>
        </q-btn>
    </div>
</template>
<script setup>
import selectProductsComponent from './components/popup-products/selectProductsComponent.vue';
import { useQuasar } from 'quasar';

const $q = useQuasar()

const addFavorites = () => {
    $q.dialog({
        component: selectProductsComponent,
    })
}
</script>
<style scoped>
    .row {
        justify-content: end;
        gap: 15px;
        border-radius: 40px;
    }

    .q-btn {
        background: var(--primary-custom-color) !important;
    }

    :deep(.q-btn__content span) {
        text-transform: initial
    }
</style>