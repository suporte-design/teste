<template>
  <q-card-section>
    <div class="row q-mt-md">
      <div class="col-12 col-md-8">
        <q-input
          outlined
          bottom-slots
          v-model="text_search"
          label="Busca"
          :dense="dense"
          style="width: 98%"
        >
          <template v-slot:append>
            <q-icon
              v-if="text_search !== ''"
              name="close"
              @click="text_search = ''"
              class="cursor-pointer"
            />
            <q-icon name="search" />
          </template>
        </q-input>
      </div>
      <div class="col-12 col-md-4">
        <q-btn
          class="full-width q-pa-md bg-grey-4 q-mb-md"
          @click="showFilters = !showFilters"
          label="Filtros"
          ><q-icon :name="changeIcon()" />
        </q-btn>
      </div>
    </div>

    <div class="row" v-if="showFilters">
      <div class="col-12 col-md-4 itens-center q-mb-sm">
        <q-select
          outlined
          clearable
          v-model="suplierFilter"
          :options="supliers"
          option-label="fornecedor_nome"
          option-value="fornecedor_id"
          label="Fornecedores"
          class="selectFilter"
        />
      </div>
      <div class="col-12 col-md-4 itens-center q-mb-sm">
        <q-select
          outlined
          clearable
          v-model="categoryFilter"
          :options="categories"
          option-label="categoria_nome"
          option-value="categoria_id"
          label="Categorias"
          class="selectFilter"
        />
      </div>
      <div class="col-12 col-md-4 itens-center q-mb-sm">
        <q-input
          type="number"
          outlined
          v-model="valueWithTax"
          label="Valor com taxa"
        />
      </div>
    </div>
  </q-card-section>
</template>

<script>
import { ref, watch } from "vue";
import { createNamespacedHelpers } from "vuex-composition-helpers";
const { useActions } = createNamespacedHelpers("rescue_award");

export default {
  props: {
    supliers: {
      required: true,
      type: Array,
    },
    categories: {
      required: true,
      type: Array,
    },
    amount: {
      type: Object,
      required: true,
    },
  },
  setup(props) {
    const showFilters = ref(false);
    const text_search = ref("");
    const suplierFilter = ref("");
    const categoryFilter = ref("");
    const valueWithTax = ref(parseInt(props.amount));
    let searchParams = ref({ preco_ate: props.amount });

    const changeIcon = () =>
      !showFilters.value ? "keyboard_arrow_down" : "keyboard_arrow_up";

    const { fetchGiftCards } = useActions({
      fetchGiftCards: "fetchGiftCards",
    });

    const filterGifts = async () => {
      await fetchGiftCards(searchParams.value);
    };

    watch(valueWithTax, (currentValue) => {
      let value = currentValue != "" ? currentValue : props.amount;
      searchParams.value["preco_ate"] = value;
      filterGifts();
    });
    watch(text_search, (currentValue) => {
      if (currentValue != "") searchParams.value["q"] = currentValue;
      else delete searchParams.value.q;
      filterGifts();
    });
    watch(suplierFilter, (currentValue) => {
      if (currentValue != null)
        searchParams.value["fornecedor_id"] = currentValue.fornecedor_id;
      else delete searchParams.value.fornecedor_id;
      filterGifts();
    });
    watch(categoryFilter, (currentValue) => {
      if (currentValue != null)
        searchParams.value["categoria_id"] = currentValue.categoria_id;
      else delete searchParams.value.categoria_id;
      filterGifts();
    });

    return {
      showFilters,
      text_search,
      changeIcon,
      suplierFilter,
      categoryFilter,
      valueWithTax,
    };
  },
};
</script>

<style lang="scss" scoped>
.container-width {
  width: 80% !important;
}
.rouded-border {
  border-radius: 10px;
}
.button-filter {
  background-color: rgb(185, 185, 185);
}
.selectFilter {
  width: 98%;
}
@media (max-width: 1024px) {
  .selectFilter {
    width: 100%;
  }
}
</style>
