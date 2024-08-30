<template>
    <div class="section-products">
        <div class="section-inner">
            <h6 v-if="searchTextMessage" v-html="searchTextMessage" />
            <div class="checkbox-container">
                <OrderBy />
                <!-- <q-checkbox v-model="selectedAll" size="xs" val="xs" label="Selecionar todos" /> -->
            </div>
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

import Product from './product.vue';
import OrderBy from './order-by.vue';
import Pagination from "@/modules/main/components/pagination";
// import Header from './header.vue';

// const selectedAll = ref(['line'])
const products = ref([]);
const searchTextMessage = ref(false)

const { 
    partner, getProducts, getSearchText, getPagination, influencer, getCurrentPage
 } = useGetters({
    partner: "partner/getPartner",
    getProducts: 'my_lists/getProducts',
    getSearchText: 'my_lists/getSearchText',
    getPagination: 'my_lists/getPagination',
    influencer: "account/getPartnerAccount",
    getCurrentPage: "my_lists/getCurrentPage",
})

const { 
    fetchProducts, setParentsIDs, setLoading, setCurrentPage, fetchProductsAndFilters,
    setInfluencerID
} = useActions({
    fetchProducts: 'my_lists/fetchProducts',
    setParentsIDs: 'my_lists/setParentsIDs',
    setLoading: 'my_lists/setLoading',
    setCurrentPage: 'my_lists/setCurrentPage',
    fetchProductsAndFilters: 'my_lists/fetchProductsAndFilters',
    setInfluencerID: 'my_lists/setInfluencerID'
})

watch(() => getProducts.value, (newValue) => {
    if (newValue && newValue.data) {
        products.value = newValue.data;

       // Atualiza a mensagem de texto de pesquisa com base nos resultados e texto de pesquisa
        searchTextMessage.value = getSearchText.value
        ? products.value.length > 0
            ? `Você pesquisou por <em>${getSearchText.value}</em>`
            : `Nenhum resultado para <em>${getSearchText.value}</em>`
        : ''; // Retorna uma string vazia se não houver texto de pesquisa
    }
}, { deep: true, immediate: true })

await new Promise(resolve => setTimeout(resolve, 1000));

const handlePageChange = async ( currentPage ) => {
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
.checkbox-container {
   margin-left: auto
}

.products-container {
    margin-top: 20px;
}

.section-inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
}

h6 {
    margin: 0px;
    font-size: clamp(13px, 3.5vw, 16px);
    text-align: center;
}

.products {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 3rem;
    justify-content: start;
}


@media (min-width: 1024px) {
    .section-products {
        padding-right: 7px;
    }
}
</style>