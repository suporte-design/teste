<template>
    <q-btn-dropdown color="primary" flat no-caps>
        <template v-slot:label>
            <div class="row items-center no-wrap">
                <div class="text-center" v-text="groupByText" />
            </div>
        </template>

        <q-list>
            <q-item clickable v-close-popup @click="groupBy('category')">
                <q-item-section>
                    <q-item-label>Categoria</q-item-label>
                </q-item-section>
            </q-item>

            <q-item 
                v-if="isDashboardCentralized"
                @click="groupBy('company')"
                clickable v-close-popup
            >
                <q-item-section>
                    <q-item-label>Empresa</q-item-label>
                </q-item-section>
            </q-item>
        </q-list>
    </q-btn-dropdown>
</template>
<script setup>
import { computed } from 'vue';
import { useActions, useGetters } from 'vuex-composition-helpers';

const { getRequestConfigInCentralized, isDashboardCentralized } = useGetters({
    getRequestConfigInCentralized: 'my_lists/getRequestConfigInCentralized',
    isDashboardCentralized: 'my_lists/isDashboardCentralized'
})

const { 
    fetchSelectedFavoritesList, setRequestConfigSelectedFavoritesList,
    setLoadingInSelectedFavoritesList
} = useActions({
    fetchSelectedFavoritesList: 'my_lists/fetchSelectedFavoritesList',
    setRequestConfigSelectedFavoritesList: 'my_lists/setRequestConfigSelectedFavoritesList',
    setLoadingInSelectedFavoritesList: 'my_lists/setLoadingInSelectedFavoritesList'
})

const groupBy = async (type) => {

    setRequestConfigSelectedFavoritesList(type)

    setLoadingInSelectedFavoritesList(true)

    try {
        await fetchSelectedFavoritesList()
    } catch (error) {
        console.log('Houve um erro ao buscar os produtos favoritos', error)
    } finally {
        setLoadingInSelectedFavoritesList(false)
    }
}

const groupByText = computed(() => {
    return getRequestConfigInCentralized.value == "category" ? 'Por categoria' :
        getRequestConfigInCentralized.value == "company" ? 'Por empresa' :
            'Agrupar'
})
</script>
<style scoped>
.q-btn-dropdown {
    border: 1px solid rgba(7, 6, 6, 0.24);
    order: 2;
    border-radius: 100px;
    width: fit-content;
    align-self: end;
    line-height: 0px !important;
    min-height: auto !important;
    padding: 2px 15px !important;
}

.q-btn-dropdown:hover {
    background-color: #f8fafc
}

.q-btn-dropdown :deep(span),
.q-btn-dropdown :deep(span .text-center)
{
    font-size: clamp(10px, 2.7vw, 14px); 
}

@media ( min-width: 640px ) {
    .q-btn-dropdown :deep(.q-btn__content) {
        padding: 3px 7px !important;
    }    
}
</style>