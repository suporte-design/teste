<template>
    <div class="filter" v-if="Object.keys(getFilters).length">
        <div v-for="( filter, key ) in getFilters" :key="key">
            <q-expansion-item :header-inset-level="1" expand-separator class="filter-child" :label="key" default-opened>
                <div v-if="Array.isArray(filter)" class="column">
                    <q-input outlined :dense="dense" :placeholder="`Busque por ${key}`">
                        <template v-slot:append>
                            <q-icon name="search" />
                        </template>
                    </q-input>

                    <q-checkbox v-for="item in getVisibleItems(key, filter)" :key="item"
                        :name="item?.title || item?.name" :val="item.id" v-model="filtersModel[key]" size="sm"
                        :label="item?.title || item?.name" />
                    <q-btn flat color="primary" v-if="filter.length > 7" @click="toggleShowAll(key)">
                        {{ showAll[key] ? 'Ver menos' : 'Ver mais' }}
                    </q-btn>

                </div>

                <div v-else class="column">
                    <q-range name="price_range" 
                        @change="changedPriceRange"
                        v-model="modelRangePrice" :min="minPrice" :max="maxPrice" label-always 
                        :right-label-value="'R$ ' + modelRangePrice.max" 
                        :left-label-value="'R$ ' + modelRangePrice.min"
                    />
                </div>

            </q-expansion-item>
        </div>

        <q-btn @click="buttonFiltered" class="button-filtered" color="primary" border>
            <span>Filtrar</span>
        </q-btn>
    </div>
</template>
<script setup>
import { ref, watch } from 'vue';
import { useActions, useGetters } from 'vuex-composition-helpers';
import { isEmptyObject } from '../../functions/isEmptyObject';


const { 
    fetchFilters, setSelectedFilters, fetchProductsAndFilters, setLoading, setOrderBy
 } = useActions({
    fetchFilters: 'my_lists/fetchFilters',
    setSelectedFilters: 'my_lists/setSelectedFilters',
    fetchProductsAndFilters: 'my_lists/fetchProductsAndFilters',
    setLoading: 'my_lists/setLoading',
    setOrderBy: 'my_lists/setOrderBy'
})

const { partner, getFilters, getSelectedFilters } = useGetters({
    partner: "partner/getPartner",
    getFilters: 'my_lists/getFilters',
    getSelectedFilters: 'my_lists/getSelectedFilters'
})


const changedPriceRange = () => {
    const updatedFilters = { ...getSelectedFilters.value };

    updatedFilters.price_range = { 
        min_price: modelRangePrice.value.min, 
        max_price: modelRangePrice.value.max 
    };

    setSelectedFilters(updatedFilters);
};

const filtersModel = ref({})
const minPrice = ref(null);
const maxPrice = ref(null);
const modelRangePrice = ref({ min: 0, max: 0 });

// Armazena o estado de "Ver mais" ou "Ver menos" para cada filtro
const showAll = ref({});

//WATCHS
watch(filtersModel, (newValue) => {
    // Verifica se há pelo menos uma propriedade com conteúdo
    const hasContent = Object.values(newValue).some(value => {
        // Verifica se o valor é um array ou um objeto não vazio
        return (Array.isArray(value) && value.length > 0) ||
            (typeof value === 'object' && value !== null && Object.keys(value).length > 0);
    });

    if (hasContent) {
        setSelectedFilters(newValue);
    }
}, { deep: true });


watch(() => getFilters.value, (newValue) => {
    if (newValue)
        for (const key in newValue) {
            if (Array.isArray(newValue[key])) {
                filtersModel.value[key] = filtersModel.value[key] || []; // Inicializa se não existir
            }

            if (key === 'price_range') {
                minPrice.value = newValue[key].min_price;
                maxPrice.value = newValue[key].max_price;

                modelRangePrice.value = {
                    min: minPrice.value,
                    max: maxPrice.value
                };
            }
        }

}, { deep: true, immediate: true });

//WATCHS


//METHODS

// Função para alternar o estado de exibição de itens para um filtro específico
const toggleShowAll = (key) => {
    showAll.value[key] = !showAll.value[key];
}

// Obtém os itens visíveis de um filtro com base no estado "Ver mais" / "Ver menos"
const getVisibleItems = (key, filter) => {
    // Se o estado showAll[key] for true, mostrar todos os itens, caso contrário, mostrar apenas os primeiros 7
    return showAll.value[key] ? filter : filter.slice(0, 5);
}

const buttonFiltered = async () => {
    if (isEmptyObject(getSelectedFilters.value)) {
        alert('Você nao aplicou nenhum filtro')
        return
    }

    setOrderBy({})
    setLoading(true)

    try {
        await fetchProductsAndFilters()
    } catch (error) {
        console.error('Erro ao busca produto', error)
    } finally {
        setLoading(false)
    }
}

//METHODS
await new Promise(resolve => setTimeout(resolve, 1000));

try {
    const payload = {
        parent_id: [partner.value?.id],
        params: ""
    }

    await fetchFilters(payload)
} catch (error) {
    console.log('Houve um error', error)
}
</script>
<style scoped>
.filter {
    display: flex;
    flex-direction: column;
    gap: 17px;
    position: relative;
}

.column {
    display: flex;
    flex-direction: column;
}

.filter-child {
    border-radius: 8px;
    padding: 15px;
    border: 1px solid rgba(0, 0, 0, 0.24);
}

.filter-child .q-input {
    margin: 2px 0px 14px 0px;
}

.filter-child strong {
    margin-bottom: 5px;
}

.q-range {
    margin-top: 2rem;
    padding: 0 0.7rem;
}


:deep(.q-btn__content) {
    text-transform: initial;
    text-align: left;
}

:deep(.q-checkbox__label) {
    font-size: clamp(12px, 3.5vw, 14px)
}

:deep(.q-checkbox__label) {
    text-transform: capitalize;
}

:deep(.q-slider__text) {
    font-size: 10px
}

:deep(.q-slider__text-container) {
    display: flex;
    height: fit-content;
    align-items: center
}

:deep(.q-expansion-item) {
    padding-top: 10px !important
}

:deep(.q-expansion-item__container > .q-item) {
    padding: 0px !important
}

:deep(.q-item__label) {
    text-transform: capitalize;
}

:deep(.q-field__native) {
    height: 35px
}

:deep(.q-field__native::placeholder) {
    font-size: clamp(10px, 3.5vw, 13px)
}

:deep(.q-slider__track),
:deep(.q-slider__thumb),
:deep(.q-btn.text-primary),
:deep(.q-checkbox__inner--truthy)
{
    color: var(--primary-custom-color) !important;
}

.button-filtered {
    position: sticky;
    bottom: 0;
    left: 0;
    width: 100%;
    z-index: 2;
    background: var(--primary-custom-color) !important;
}
</style>
<style scoped src="../../styles/q-input.css"></style>