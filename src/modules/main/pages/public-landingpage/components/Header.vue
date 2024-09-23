<template>
    <div class="header">
        <div class="header-inner">
            <div class="header-left">
                <q-img :src="companyDetails?.logo" />
            </div>
            <div class="header-center">
                <q-form @submit.prevent="showMenuSearchbar = true">
                    <q-input
                        ref="refSearchInput" 
                        outlined 
                        autocomplete="off"
                        @click="showMenuSearchbar = true"
                        placeholder="O que você procura hoje?"
                        menu-anchor="none"
                        v-model="searchQuery"
                    >
                        <q-btn type="submit" flat>
                            <q-icon name="search" />
                        </q-btn>
                    </q-input>
                </q-form>
                <q-menu 
                    class="q-menu-lp-searchbar"
                    fit :offset="[6, 0]"
                    persistent
                    no-parent-event
                    transition-show="jump-down"
                    transition-hide="jump-up"
                    @show="openSearchbar"
                    @hide="bodyScroll.disabled"
                    v-model="showMenuSearchbar"
                >
                <div class="searchbar-content">
                    <q-btn flat icon="close" @click="showMenuSearchbar = false" />
                    <div class="searchbar-products" v-if="filteredProducts.length && searchQuery.length">
                        <div v-for="product in filteredProducts" :key="product.product_id">
                            <ProductCard :data="product"/>
                        </div>
                    </div>
                    <div style="margin: 0 auto" v-else-if="searchQuery.length === 0">
                        Procure por algo...
                    </div>

                    <div style="margin: 0 auto" v-if="filteredProducts.length === 0 && searchQuery.length">
                        <span>Nenhum produto encontrado...</span>
                    </div>
                </div>
                </q-menu>
            </div>
            <div class="header-right">
                <q-btn flat class="external-link" v-if="$q.screen.width > 599" @click="goToExternalStore">
                    Ir para {{ companyDetails?.name.split(' ').slice(0, 1).join() }}
                </q-btn>

                <div v-else>
                    <q-btn flat color="black" icon="menu" @click="setSidebarStatus(true)" />
                </div>
            </div>
        </div>
    </div>
    <Tabs v-if="$q.screen.width > 900" :data="getProductsByCategories" :scrollTo="scrollTo" />

    <Sidebar 
        :data="getProductsByCategories" 
        :scrollTo="scrollTo" 
        :handleMenuClick="handleMenuClick"
    />
</template>
<script setup>
import { computed, defineProps, nextTick, ref, watch } from 'vue';
import { useActions, useGetters } from 'vuex-composition-helpers';
import Sidebar from './Sidebar.vue';
import Tabs from './Tabs.vue';
import ProductCard from './ProductCard.vue';

const props = defineProps({
    companyDetails: Object,
    getProductsByCategories: Object,
    scrollTo: Function,
    ecommCustomization: Object
})

const refSearchInput = ref(null)
const showMenuSearchbar = ref(false)
const searchQuery = ref('')

const { getAllProducts } = useGetters({
    getAllProducts: 'public_landingpage/getAllProducts'
})

const { setSidebarStatus } = useActions({
    setSidebarStatus: 'public_landingpage/setSidebarStatus'
})

watch(searchQuery, (newValue) => {
    if ( newValue.length > 0 ) showMenuSearchbar.value = true
    else showMenuSearchbar.value = false
})

// Computed que filtra os produtos com base no texto do q-input
const filteredProducts = computed(() => {
  return getAllProducts.value.filter(product => 
    product.name.toLowerCase().includes(searchQuery.value.toLowerCase())
  );
});

const handleMenuClick = (title) => {
 setSidebarStatus(false);
 showMenuSearchbar.value = false;

  nextTick(() => {
    props.scrollTo(title);
  });
};

const goToExternalStore = () => {
    window.open(
        props.ecommCustomization?.ecomm_customization?.link_to_store,
        '_blank'
    )
}

const openSearchbar = () => {
    bodyScroll.enabled();

    nextTick(() => {
        refSearchInput.value.focus();
    });
}

// Funções para desabilitar e habilitar o scroll do body
const bodyScroll = {
    enabled: () => {
        document.body.classList.add('no-scroll')
    },

    disabled: () => {
        document.body.classList.remove('no-scroll')
    }
}

console.log('TodosOsProdutos', getAllProducts.value)
</script>
<style scoped>
.header {
    padding: 0.7rem 0.5rem;
}

.header-inner {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 7px
}

.header-center {
    flex: 1;
    display: flex;
    justify-content: center;
}

.header-right .external-link {
    border-radius: 6px;
    transition: background-color 250ms ease;
    text-decoration: underline;
}


.header-right .external-link:hover {
    background-color: #f4f4f4;
}

.q-form {
    width: 100%;
    max-width: 600px; 
}

.q-form :deep(i) {
    color: var(--primary-custom-color)
}

.q-form :deep(.q-field__control) {
    height: 45px;
}

.searchbar-content {
    padding: 1rem;
    display: grid;
    position: relative;
    scrollbar-width: none;
}

.searchbar-content .q-btn:first-child {
    float: right;
    width: fit-content;
    position: absolute;
    right: 0px;
    top: 0.2rem
}

.searchbar-products {
    display: grid;
    justify-content: center;
    grid-template-columns: repeat(2, 1fr); /* 2 produtos por linha no mobile */
    justify-items: center;
    margin-top: 2rem;
    gap: 1rem; /* Espaçamento entre os produtos */
}

.searchbar-products .q-card {
    max-width: 100% ;
    min-width: 100%;
    width: 100% !important;
    height: 260px !important;
}

.searchbar-products .q-card :deep(.q-img) {
    height: 120px !important;
}

.searchbar-products .q-card :deep(.text-caption) {
    font-size: clamp(7px, 3vw, 8px) !important;
}

.searchbar-products .q-card :deep(.card-title) {
    font-size: clamp(10px, 3.3vw, 12px);
}

.searchbar-products .q-card :deep(.discount) {
    font-size: clamp(9px, 3.3vw, 10px) !important;
}

.searchbar-products .q-card :deep(.current-price) {
    font-size: clamp(11px, 3.5vw, 13px);
}

.searchbar-products .q-card :deep(.hover-button) {
    display: none;
}

.searchbar-products .q-card :deep(.btn-add-to-cart) {
    display: none
}

.searchbar-products .q-card :deep(.description) {
    display: none;
}

:deep(.q-field--outlined .q-field__control) {
    background-color: #f4f4f4;
}

:deep(.q-field--outlined .q-field__control:before) {
    border: none;
}

.q-img {
    width: 90px;
}

.external-link :deep(span) {
    text-transform: initial;
    font-size: clamp(12px, 3.5vw, 15px);
}

.external-link.text-primary {
    color: var(--primary-custom-color) !important;
}

@media ( max-width: 639px ) {
    :deep(.q-field .q-btn) {
        padding-right: 0px;
    }

    :deep(.btn-add-to-cart) {
        max-width: 42px;
        max-height: 25px;
    }

    :deep(.btn-add-to-cart .q-btn__content) {
        display: flex;
        justify-content: center;
        align-items: center;
    }

    :deep(.btn-add-to-cart .q-icon) {
        font-size: 1.2rem;
    }
}

@media ( min-width: 640px ) {
    .header {
        padding: 1rem;
    }

    .header-left,
    .header-right {
        flex: 0 0 200px;
    }

    .header-right {
        display: block;
    }

    .searchbar-products {
        grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); /* Responsivo */
        grid-template-columns: repeat(4, 1fr); /* No máximo 3 colunas */
    }

    .searchbar-products .q-card {
        max-width: 200px !important;
        min-width: 200px !important;
        width: 200px !important;
        height: 260px !important;
    }

    .q-img {
        width: 120px;
    }
}
</style>
<style>
@media ( max-width: 639px ) {
    .q-menu.q-menu-lp-searchbar {
        left: 0px !important;
        width: 100vw !important;
        min-width: 100vw !important;
        top: 60px !important;
        height: 100vh;
        min-height: 100vh;
        padding-bottom: 5rem
    }
}
</style>