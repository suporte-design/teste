<template>
    <section>
        <q-linear-progress color="primary" indeterminate class="q-mb-lg" v-if="isLoading" />
        <div class="products-container" v-if="getSelectedFavoritesList.length > 0">
            <div class="products">
                <Product 
                    v-for="( product, index ) in getSelectedFavoritesList" 
                    :key="index" :product="product" 
                />
            </div>
            <Pagination 
                class="pagination" 
                :resource="getPaginationFavoriteProductsSelected"
                :repository="handlePageChange" 
            />
        </div>
        <NoProducts v-else />
    </section>
</template>
<script setup>
import { useActions, useGetters } from 'vuex-composition-helpers';
import { onMounted, ref } from 'vue';

import NoProducts from '../popup-products/no-products.vue';
import Product from './product.vue';
import Pagination from "@/modules/main/components/pagination";

const isLoading = ref(false);

const { fetchSelectedFavoritesList, setCurrentPageFavoriteProductsSelected } = useActions({
    fetchSelectedFavoritesList: 'my_lists/fetchSelectedFavoritesList',
    setCurrentPageFavoriteProductsSelected: 'my_lists/setCurrentPageFavoriteProductsSelected'
})

const { getSelectedFavoritesList, getPaginationFavoriteProductsSelected } = useGetters({
    getSelectedFavoritesList: 'my_lists/getSelectedFavoritesList',
    getPaginationFavoriteProductsSelected: 'my_lists/getPaginationFavoriteProductsSelected'
})

const handlePageChange = async (currentPage) => {
    setCurrentPageFavoriteProductsSelected(currentPage.page)
    isLoading.value = true

    try {
        await fetchSelectedFavoritesList()
    } catch (error) {
        console.error('Erro ao busca produto', error)
    } finally {
        isLoading.value = false
    }
}

onMounted(() => fetchSelectedFavoritesList())
</script>
<style scoped>
.products-container {
    display: grid;
    justify-content: center;
}

.products {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 1.5rem;
    justify-content: center;
}

@media (min-width: 768px) {
    .products {
        grid-template-columns: repeat(4, 1fr);
    }
}

@media (min-width: 1024px) {
    .products {
        grid-template-columns: repeat(5, 1fr);
    }
}
</style>