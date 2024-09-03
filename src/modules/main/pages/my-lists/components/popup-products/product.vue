<template>
    <div class="product" :data-category-id="product.category_id">
        <div class="product-header">
            <a href="#" class="add-favorite" @click="addToFavorite">
                <q-icon color="primary" :name="iconName" size="1.4rem" />
            </a>
            <q-img :src="product.full_url" loading="lazy" />
        </div>
        <div class="product-body">
            <h4 v-text="product.name" />
            <p v-text="price(product.price_ref)" />
        </div>
    </div>
</template>
<script setup>
import { defineProps, ref, watch } from 'vue';
import { useActions, useGetters } from 'vuex-composition-helpers';
import { notifyInfo } from "@/shared/helpers/notify";

const props = defineProps({
    product: {
        type: Object,
        required: true
    }
})

const iconName = ref('favorite_border')

const { getProducts, getSelectedAllProducts } = useGetters({
    getProducts: 'my_lists/getProducts',
    getSelectedAllProducts: 'my_lists/getSelectedAllProducts'
})

const { 
    setProductsAsFavorite, setProducts, setSelectedAllProducts, fetchProductsAndFilters
 } = useActions({
    setProductsAsFavorite: 'products/setProductsAsFavorite',
    setProducts: 'my_lists/setProducts',
    setSelectedAllProducts: 'my_lists/setSelectedAllProducts',
    fetchProductsAndFilters: 'my_lists/fetchProductsAndFilters',
})

watch(getSelectedAllProducts, (newValue) => {
    if ( newValue.length ) {
        const theProductHasBeenSelected =  newValue.find(
            productID => productID == props.product.product_id
        )

        if ( theProductHasBeenSelected ) iconName.value = 'favorite';
    } else {
        iconName.value = 'favorite_border';
    }
}, { deep: true })

//METHODS
const price = (price) => {
    return `R$ ${Number(price).toFixed(2)}`
}

const removeProductFromStore = () => {
   // Verifica se getProducts.value existe e contém a propriedade data
   if (!getProducts.value || !getProducts.value.data) {
        console.error('Os produtos não foram carregados corretamente.');
        return;
    }

    // Obtém os produtos atuais do estado Vuex
    const { data } = getProducts.value;

    // Identifica o ID do produto que deve ser removido
    const productID = props.product.product_id;

    // Filtra os produtos, removendo aquele que possui o productID especificado
    const updatedData = data.filter(product => product.product_id !== productID);

    // Atualiza apenas a propriedade 'data' do estado Vuex
    setProducts({ data: updatedData });
}

// Função para adicionar o produto ao array de produtos selecionados
const addProductInAllSelected = () => {
    const updatedSelectedProducts = [...getSelectedAllProducts.value, props.product.product_id];
    setSelectedAllProducts(updatedSelectedProducts);

    iconName.value = 'favorite';
};

// Função para remover o produto do array de produtos selecionados
const removeProductInAllSelected = ( index ) => {

    const updatedSelectedProducts = [...getSelectedAllProducts.value];
    updatedSelectedProducts.splice(index, 1);
    setSelectedAllProducts(updatedSelectedProducts);

    iconName.value = 'favorite_border';
};

// Função para verificar se a seleção múltipla está habilitada
const multipleSelectionIsEnabled = () => {
    if (getSelectedAllProducts.value.length === 0) return false;

    const productIndex = getSelectedAllProducts.value.findIndex(
        productID => productID == props.product.product_id
    );

    // Alterna entre adicionar ou remover o produto da lista de selecionados
    productIndex === -1 ? addProductInAllSelected() : removeProductInAllSelected(productIndex);

    return true;
};

const addToFavorite = async () => {
    if ( multipleSelectionIsEnabled() ) return;

    iconName.value = 'favorite';

    try {
        await setProductsAsFavorite({ prod_ids: [ props.product.product_id ] });

        removeProductFromStore()
        notifyInfo("products.product_marked_as_favorite")
        
        await fetchProductsAndFilters()

    } catch (error) {
        console.error('Houve um erro ao salvar favorito', error)
    } finally {
        setTimeout(() => {
            iconName.value = 'favorite_border'
        }, 500);
    }
}
</script>
<style scoped>
.product {
    border-radius: 6px;
    position: relative;
    box-shadow: rgba(0, 0, 0, 0.05) 0px 0px 0px 1px;
}

.product-header {
    background-color: #F5F6F8;
    position: relative;
}

.product-body {
    padding: 0px 0.55rem 0.2rem 0.55rem
}

.add-favorite {
    position: absolute;
    right: 0.35rem;
    top: 0.3rem;
    z-index: 5;
    transition: transform 0.3s ease;
}

.add-favorite:hover {
    transform: scale(1.1)
}

.q-img {
    width: 120px;
    margin: 0px auto 8px auto;
    display: flex;
}

small {
    background-color: rgba(0, 0, 0, 0.1);
    border-radius: 40px;
    padding: 0.2rem 0.5rem;
    font-size: 9.5px;
}

h4 {
    font-size: clamp(12px, 3.5vw, 14px);
    font-weight: 400;
    line-height: 1.3
}

p {
    font-size: clamp(12px, 3.5vw, 14px);
    font-weight: 500;
}

.q-btn {
    background-color: #2980b9;
    color: #fff;
    width: 100%;
    border-radius: 8px;
}

.q-btn span {
    text-transform: capitalize;
}

:deep(.q-icon.text-primary) {
    color: var(--primary-custom-color) !important;
}
</style>