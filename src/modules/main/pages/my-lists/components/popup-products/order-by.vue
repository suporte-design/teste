<template>
    <div class="q-pa-md">
      <q-btn-dropdown
        color="primary"
        flat
        no-caps
      >
        <template v-slot:label>
          <div class="row items-center no-wrap">
            <div class="text-center" v-text="orderByText" />
          </div>
        </template>
  
        <q-list>
          <q-item clickable v-close-popup @click="handleOrderBy('asc')">
            <q-item-section>
              <q-item-label>Menor preço</q-item-label>
            </q-item-section>
          </q-item>
  
          <q-item clickable v-close-popup @click="handleOrderBy('desc')">
            <q-item-section>
              <q-item-label>Maior preço</q-item-label>
            </q-item-section>
          </q-item>
  
        </q-list>
      </q-btn-dropdown>
    </div>
  </template>
<script setup>
import { useActions, useGetters } from 'vuex-composition-helpers';
import { computed } from 'vue';


const { setOrderBy, fetchProductsAndFilters, setLoading } = useActions({
    setOrderBy: 'my_lists/setOrderBy',
    fetchProductsAndFilters: 'my_lists/fetchProductsAndFilters',
    setLoading: 'my_lists/setLoading'
    // fetchProductsAndFilters: 'my_lists/fetchProductsAndFilters',
})

const { getOrderBy } = useGetters({
    getOrderBy: 'my_lists/getOrderBy',
})

const orderByText = computed(() => {
    const text = getOrderBy.value;
    return Object.entries(text).length == 0 ? 'Ordenar por' : 
    ( text.asc_desc == 'asc' ? 'Menor preço' : 'Maior preço' )
})

const handleOrderBy = async ( type ) => {
    setLoading(true)
    
    setOrderBy({ 
        field: "price", 
		asc_desc: type
    });

    console.log('ValorAtualizado', getOrderBy.value)

    try {
        await fetchProductsAndFilters()
    } catch (error) {
        console.error('Erro ao busca produto', error)
    } finally {
        setLoading(false)
    }
}
</script>
<style scoped>
    .q-btn {
        border: 1px solid rgba(0, 0, 0, 0.24);
        border-radius: 6px
    }

    :deep(.text-primary),
    :deep(.q-item:hover)
    {
      color: var(--primary-custom-color) !important;
    }
</style>