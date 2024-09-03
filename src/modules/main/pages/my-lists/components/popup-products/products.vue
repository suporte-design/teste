<template>
    <div class="section-products">
        <div class="section-inner">
            <div class="toolbar">
                <q-btn 
                    v-if="$q.screen.lt.md"
                    class="btn-filters q-pa-none"
                    @click="setDrawer(!getDrawer)"
                    flat
                >
                    <q-icon name="filter_list" size="0.95rem" />
                    <span>Filtrar</span>
                </q-btn>
                <q-btn 
                    flat
                    size="md"
                    @click="saveMultipleSelected" 
                    v-if="getSelectedAllProducts.length"
                    class="btn-select-all-products"
                >
                    <span> {{ getSelectedAllProducts.length }} Produtos</span>
                    <q-icon class="q-ml-xs" name="favorite" size="0.95rem"/>
                </q-btn>
               <div class="toolbar-inner">   
                    <OrderBy />   
                    <q-checkbox 
                        v-model="modelMultipleSelected" 
                        size="xs" val="xs" :label="labelMultipleSelected" 
                        @update:model-value="setSelectedAllProducts"
                    />
               </div>
            </div>
        </div>
        <div 
        v-if="getSelectedAllProducts.length" 
        class="select-all-products"
        >
            <span>
                {{ getSelectedAllProducts.length }} produtos selecionados
            </span>
            <q-btn flat size="md" class="btn-select-all-products q-ml-md" label="Salvar selecionados"/>
        </div>
        <div class="products-container">
            <div class="products" v-if="products && products.length">
                <Product v-for="( product, index ) in products" :key="index" :product="product" />
            </div>
            <pagination
                :resource="getPagination"
                :repository="handlePageChange"
            />
        </div>
    </div>
</template>
<script setup>
import { ref, watch } from 'vue';
import { useActions, useGetters } from 'vuex-composition-helpers';
import { notifyInfo } from "@/shared/helpers/notify";
import { useQuasar } from 'quasar';

import Product from './product.vue';
import OrderBy from './order-by.vue';
import Pagination from "@/modules/main/components/pagination";
// import Header from './header.vue';

const $q = useQuasar();

const products = ref([]);
const modelMultipleSelected = ref(false)
const labelMultipleSelected = ref('Selecionar todos');

const { 
    partner, getProducts, getPagination, influencer, getCurrentPage,
    getSelectedAllProducts, getDrawer
 } = useGetters({
    partner: 'partner/getPartner',
    getProducts: 'my_lists/getProducts',
    getPagination: 'my_lists/getPagination',
    influencer: 'account/getPartnerAccount',
    getCurrentPage: 'my_lists/getCurrentPage',
    getSelectedAllProducts: 'my_lists/getSelectedAllProducts',
    getDrawer: 'my_lists/getDrawer'
})

const { 
    fetchProducts, setParentsIDs, setLoading, setCurrentPage, fetchProductsAndFilters,
    setInfluencerID, setSelectedAllProducts, setProductsAsFavorite, setDrawer
} = useActions({
    fetchProducts: 'my_lists/fetchProducts',
    setParentsIDs: 'my_lists/setParentsIDs',
    setLoading: 'my_lists/setLoading',
    setCurrentPage: 'my_lists/setCurrentPage',
    fetchProductsAndFilters: 'my_lists/fetchProductsAndFilters',
    setInfluencerID: 'my_lists/setInfluencerID',
    setSelectedAllProducts: 'my_lists/setSelectedAllProducts',
    setProductsAsFavorite: 'products/setProductsAsFavorite',
    setDrawer: 'my_lists/setDrawer'
})

watch(modelMultipleSelected, (newValue) => {
    if ( newValue ) {
        const { data } = getProducts.value

        const getOnlyProductsID = data.map(product => product?.product_id)

        setSelectedAllProducts(getOnlyProductsID)

         labelMultipleSelected.value = 'Desmarcar'
    } else {
        setSelectedAllProducts([])
        labelMultipleSelected.value = 'Selecionar todos'
    }
})

watch(getSelectedAllProducts, (newValue) => {
    if ( newValue.length ) modelMultipleSelected.value = true;
    else modelMultipleSelected.value = false
})


watch(() => getProducts.value, (newValue) => {
    if (newValue && newValue.data) {
        products.value = newValue.data;

    //    // Atualiza a mensagem de texto de pesquisa com base nos resultados e texto de pesquisa
    //     searchTextMessage.value = getSearchText.value
    //     ? products.value.length > 0
    //         ? `Você pesquisou por <em>${getSearchText.value}</em>`
    //         : `Nenhum resultado para <em>${getSearchText.value}</em>`
    //     : ''; // Retorna uma string vazia se não houver texto de pesquisa
    }
}, { deep: true })

await new Promise(resolve => setTimeout(resolve, 1000));

const handlePageChange = async ( currentPage ) => {
    setSelectedAllProducts([])
    setCurrentPage(currentPage.page)
    setLoading(true)

    try {
        await fetchProductsAndFilters()
    } catch (error) {
        console.error('Erro ao busca produto', error)
    } finally {
        setLoading(false)
    }
}


const cancelMultipleSelected = () => {
    modelMultipleSelected.value = false
    setSelectedAllProducts([])
}

console.log(cancelMultipleSelected)

const saveMultipleSelected = async () => {
    const getMultipleSelectedProducts = getSelectedAllProducts.value;

    setLoading(true)
    cancelMultipleSelected()

    try {
        await setProductsAsFavorite({ prod_ids: [...getMultipleSelectedProducts] })

        await fetchProductsAndFilters()

        notifyInfo(`${getMultipleSelectedProducts.length} produtos foram adicionados aos favoritos`)
    } catch (error) {
        console.log('Houve um erro ao salvar múltiplos favoritos', error)
    } finally {
        setLoading(false) 
    }
}


try {
    setParentsIDs([ partner.value?.id ])
    setInfluencerID([ influencer.value?.id ])

    const payloadFetchProducts = {
        parent_ids: [partner.value?.id],
        favorites: 0,
        partner_ids: [influencer.value?.id],
        page: getCurrentPage.value
    }

    await fetchProducts(payloadFetchProducts)
} catch (error) {
    console.log('Houve um error', error)
}
</script>
<style scoped>
.products-container {
    margin-top: 20px;
}

.section-inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin: 7px 0px;
}

.toolbar {
   display: flex;
   gap: 15px;
   justify-content: space-between;
   width: 100%;
}

.toolbar .q-btn:first-child {
    top: 0.1rem;
    align-self: baseline
}

.toolbar .q-btn:first-child :deep(i) {
    top: 0.02rem;
    position: relative;
}

.toolbar-inner {
    display: grid;
    align-items: center;
    gap: 10px;
}

.toolbar-inner > div :deep(button){
    float: right;
}

.toolbar-inner :deep(.q-checkbox__inner) {
    margin-left: auto;
}

:deep(.btn-filters .q-btn__content) {
    display: flex;
    align-items: center;
    flex-wrap: nowrap;
    gap: 3px;
}

:deep(.btn-filters .q-btn__content span) {
    text-transform: initial;
    font-weight: 400;
}

:deep(.btn-filters .q-btn__content i) {
    top: -0.1rem;
}

:deep(.q-checkbox__label) {
    font-size: clamp(13px, 2.5vw, 14px);
    line-height: 1;
}

.btn-select-all-products {
    border: 1px solid rgba(0, 0, 0, 0.24);
    border-radius: 100px;
    max-width: 145px;
    display: flex;
    height: fit-content;
    min-height: fit-content;
    gap: 7px;
    align-items: center;
    justify-content: center;
    text-transform: initial;
    width: 100%;
    font-weight: normal;
    padding: 4px 16px;
}

.btn-select-all-products span {
    font-size: clamp(12.5px, 2.5vw, 14px);
}

.select-all-products > div {
    justify-content: center;
    display: flex;
}

.select-all-products .q-btn :deep(.q-btn__content) {
    font-size: clamp(13px, 2.5vw, 14px);
}

.select-all-products span {
    text-align: center;
}

.select-all-products .q-btn {
    text-transform: initial;
    font-weight: 400;
    border-radius: 100px;
}

.select-all-products .q-btn :deep(.q-btn__content) {
    font-size: clamp(11px, 2.5vw, 12.5px);
}

.select-all-products .q-btn:first-child {
    background-color: var(--primary-custom-color);
    color: #fff;
}

:deep(.q-checkbox__inner--truthy) {
    color: var(--primary-custom-color);
}


h6 {
    margin: 0px;
    font-size: clamp(14px, 3.5vw, 16px);
    text-align: left;
}

.products {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 1rem;
    justify-content: start;
}

@media ( min-width: 640px ) {
    .toolbar-inner {
        display: flex;
        margin-left: auto
    }

    .toolbar-inner > div:first-child {
        order: 2
    }

    .toolbar-inner > div:last-child {
        order: 1
    }

    .select-all-products {
        padding: 0.7rem 4rem;
        display: flex;
        width: fit-content;
        margin: 0.5rem auto;
    }
}

@media (min-width: 1024px) {
    .section-products {
        padding-right: 7px;
    }

    .products {
        grid-template-columns: repeat(3, 1fr);
        gap: 3rem;
    }
}
</style>