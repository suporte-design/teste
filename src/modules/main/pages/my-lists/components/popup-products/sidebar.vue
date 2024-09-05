<template>
    <div class="filter" v-if="Object.keys(getFilters).length">
        <div v-for="({ data, label }, key ) in getFilters" :key="key">
            <q-expansion-item :header-inset-level="1" expand-separator class="filter-child" :label="label"
                default-opened>
                <div v-if="Array.isArray(data)" class="column">
                    <q-input outlined :placeholder="`Busque por ${label}`" v-model="searchQueries[key]">
                        <template v-slot:append>
                            <q-icon name="search" />
                        </template>
                    </q-input>

                    <!-- Renderiza itens filtrados dinamicamente -->
                    <q-checkbox 
                        v-for="item in getVisibleItems(key)" 
                        :key="getCheckboxProps(item).key"
                        :name="getCheckboxProps(item).name" 
                        :val="getCheckboxProps(item).key"
                        v-model="filtersModel[key]" 
                        size="sm" 
                        :label="getCheckboxProps(item).label" 
                    />

                   <!-- Botão para alternar entre 'Ver menos' e 'Ver mais' -->
                   <q-btn flat color="primary" v-if="filteredItems[key].length > 7" @click="toggleShowAll(key)">
                    {{ showAll[key] ? 'Ver menos' : 'Ver mais' }}
                   </q-btn>

                </div>

                <div v-else class="column">
                    <q-range name="price_range" @change="changedPriceRange" v-model="modelRangePrice" :min="minPrice"
                        :max="maxPrice" label-always :right-label-value="'R$ ' + modelRangePrice.max"
                        :left-label-value="'R$ ' + modelRangePrice.min" />
                </div>

            </q-expansion-item>
        </div>

        <q-btn @click="buttonFiltered" class="button-filtered" color="primary" border>
            <span>Filtrar</span>
        </q-btn>
    </div>
</template>
<script setup>
import { ref, watch, onMounted, onBeforeUnmount, computed } from 'vue';
import { useActions, useGetters } from 'vuex-composition-helpers';
import { useQuasar } from 'quasar';

const $q = useQuasar();

const {
    fetchFilters, setSelectedFilters, fetchProductsAndFilters, setLoading, setOrderBy,
    setDrawer, setSelectedAllProducts
} = useActions({
    fetchFilters: 'my_lists/fetchFilters',
    setSelectedFilters: 'my_lists/setSelectedFilters',
    fetchProductsAndFilters: 'my_lists/fetchProductsAndFilters',
    setLoading: 'my_lists/setLoading',
    setOrderBy: 'my_lists/setOrderBy',
    setDrawer: 'my_lists/setDrawer',
    setSelectedAllProducts: 'my_lists/setSelectedAllProducts',
})

const { partner, getFilters, getSelectedFilters, getResearchingProduct } = useGetters({
    partner: "partner/getPartner",
    getFilters: 'my_lists/getFilters',
    getSelectedFilters: 'my_lists/getSelectedFilters',
    getResearchingProduct: 'my_lists/getResearchingProduct'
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
const searchQueries = ref({}); // Estado reativo para consultas de pesquisa

// Armazena o estado de "Ver mais" ou "Ver menos" para cada filtro
const showAll = ref({});


// Ouve os checkbox para adicionar/remover sua categoria 
watch(filtersModel, (newValue) => {

    setSelectedFilters(newValue);

}, { deep: true });

// Se o usuário pesquisar usando o q-input 'Busque por', remove os checkbox ativos
watch(getResearchingProduct, (newValue) => {
    if (newValue) clearActiveCheckboxes();
})


// Cria um model para cada chave de filtro (como categories, brands, price_range)
watch(() => getFilters.value, (filters) => {
    if (filters)
        for (const key in filters) {

            if (Array.isArray(filters[key].data)) {
                filtersModel.value[key] = filtersModel.value[key] || []; // Inicializa se não existir
            }

            if (key === 'price_range') {
                const { data } = filters[key];

                minPrice.value = data.min_price;
                maxPrice.value = data.max_price;

                modelRangePrice.value = {
                    min: minPrice.value,
                    max: maxPrice.value
                };
            }
        }

}, { deep: true });



// Filtra itens com base na pesquisa
const filteredItems = computed(() => {
    const result = {};
    for (const key in getFilters.value) {
        const { data } = getFilters.value[key];
        if (Array.isArray(data)) {
            const query = searchQueries.value[key]?.toLowerCase() || '';
            result[key] = data.filter((item) =>
                getCheckboxProps(item).label.toLowerCase().includes(query)
            );
        }
    }
    return result;
});

//  Determina os itens visíveis com base na pesquisa e no estado de "Ver mais"
const getVisibleItems = (key) => {
    const items = filteredItems.value[key] || [];
    
    // Se houver uma pesquisa ativa, mostra todos os itens correspondentes.
    if (searchQueries.value[key]?.trim()) {
        return items;
    }

    // Se "Ver mais" estiver ativo, mostra todos os itens filtrados.
    return showAll.value[key] ? items : items.slice(0, 7);
};



//METHODS

// Função para alternar o estado de exibição de itens para um filtro específico
const toggleShowAll = (key) => {
    showAll.value[key] = !showAll.value[key];
}

const buttonFiltered = async () => {
    // Em telas menores, fecha o menu após clicar em filtrar
    if ($q.screen.lt.md) {
        setDrawer(false)
    }

    setOrderBy({})
    setSelectedAllProducts([])
    setLoading(true)

    try {
        await fetchProductsAndFilters()
    } catch (error) {
        console.error('Erro ao busca produto', error)
    } finally {
        setLoading(false)
    }
}

const getCheckboxProps = (item) => {
    const isString = typeof item === 'string';

    return {
        key: isString ? item : item.id,
        name: isString ? item : (item.title || item.name),
        label: isString ? item : (item.title || item.name),
    };
};

// Método para desmarcar todos os checkboxes
const clearActiveCheckboxes = () => {
    for (const key in filtersModel.value) {
        if (Array.isArray(filtersModel.value[key])) {
            filtersModel.value[key] = []; // Limpa todos os checkboxes selecionados para este filtro
        }
    }
};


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

onMounted(() => {
    document.body.classList.remove('theme-light-dark')
})

onBeforeUnmount(() => {
    document.body.classList.add('theme-light-dark')
})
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
:deep(.q-checkbox__inner--truthy) {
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