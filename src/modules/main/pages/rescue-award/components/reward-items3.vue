<template>
  <div class="q-pa-md q-gutter-sm">
    <q-btn
      class="q-ma-sm default-rounded text-weight-regular"
      @click="bar = true"
      :disable="disabled"
      unelevated
      color="dark"
      :loading="recuse_in_request"
      :label="$t('global.select')"
    />

    <q-dialog v-model="bar" full-width position="bottom">
      <q-scroll-area style="height: 700px">
        <q-card>
          <q-bar class="card-rescue-award-bar bg-dark text-white">
            <q-icon name="redeem" />
            <div class="text-bar">
              {{
                $t("my_points.award.select_u_option", { type: option.title })
              }}
            </div>
            <q-space />
            <q-btn flat icon="close" v-close-popup>
              <q-tooltip>Fechar</q-tooltip>
            </q-btn>
          </q-bar>
          <q-card-section>
            <div class="bg-grey-4 rouded-border">
              <div class="q-pa-sm">
                <div class="text-h6 itens-center">
                  TOTAL DE CRÉDITOS: <strong>{{ data.point }}</strong>
                </div>
                <reward-card-information />
              </div>
            </div>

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
                  :options="giftCardSuppliers"
                  option-label="fornecedor_nome"
                  option-value="fornecedor_id"
                  label="Fornecedores"
                  class="selectFilter"
                />
                {{ suplierFilter }}
              </div>
              <div class="col-12 col-md-4 itens-center q-mb-sm">
                <q-select
                  outlined
                  clearable
                  v-model="categoryFilter"
                  :options="giftCardCategories"
                  option-label="categoria_nome"
                  option-value="categoria_id"
                  label="Categorias"
                  class="selectFilter"
                />
              </div>
              <div class="col-12 col-md-4 itens-center q-mb-sm">
                <q-input
                  outlined
                  v-model="valueWithTax"
                  label="Valor com taxa"
                />
              </div>
            </div>
            <hr />
            <div class="">
              <q-scroll-area
                :thumb-style="{ width: '5px' }"
                :content-style="{ width: '5px' }"
                :content-active-style="{ color: 'black' }"
                style="height: 65vh"
              >
                <div class="gift-cards-container row" v-if="giftCards !== null">
                  <reward-item
                    v-for="item in giftCards.data"
                    :item="item"
                    :key="`option-${item.id}`"
                    :option="option"
                    :data="data"
                  />
                </div>
              </q-scroll-area>
            </div>
          </q-card-section>
        </q-card>
      </q-scroll-area>
    </q-dialog>
  </div>
</template>

<script>
import { ref, onBeforeMount } from "vue";
import RewardItem from "./reward-item";
//import RewardFilter from "./reward-filter";
import { createNamespacedHelpers } from "vuex-composition-helpers";
//import Pagination from "../../../components/pagination";
import RewardCardInformation from "./reward-card-information.vue";
const { useActions, useGetters } = createNamespacedHelpers("rescue_award");

export default {
  //components: { Pagination, RewardItem, RewardFilter, RewardCardInformation },
  components: { RewardCardInformation, RewardItem },

  props: {
    disabled: {
      required: true,
      type: Boolean,
    },
    recuse_in_request: {
      required: true,
      type: Boolean,
    },
    option: {
      type: Object,
      required: true,
    },
    data: {
      type: Object,
      required: true,
    },
  },
  setup(props) {
    const bar = ref(false);
    const showFilters = ref(false);

    const text_search = ref("");
    const suplierFilter = ref("");
    const categoryFilter = ref("");
    const valueWithTax = ref(props.data.amount);

    let giftCards = ref(null);
    let giftCardSuppliers = ref([]);
    let giftCardCategories = ref([]);
    let giftCardDepartments = ref([]);

    const changeIcon = () =>
      !showFilters.value ? "keyboard_arrow_down" : "keyboard_arrow_up";

    const {
        fetchGiftCards,
        fetchGiftCardSuppliers,
        fetchGiftCardCategories,
        fetchGiftCardDepartments,
      } = useActions({
        fetchGiftCards: "fetchGiftCards",
        fetchGiftCardSuppliers: "fetchGiftCardSuppliers",
        fetchGiftCardCategories: "fetchGiftCardCategories",
        fetchGiftCardDepartments: "fetchGiftCardDepartments",
      }),
      {
        getGiftCards,
        getGiftCardSuppliers,
        getGiftCardCategories,
        getGiftCardDepartments,
      } = useGetters({
        getGiftCards: "getGiftCards",
        getGiftCardSuppliers: "getGiftCardSuppliers",
        getGiftCardCategories: "getGiftCardCategories",
        getGiftCardDepartments: "getGiftCardDepartments",
      });

    onBeforeMount(async () => {
      await fetchGiftCards({ preco_ate: valueWithTax.value });
      giftCards.value = getGiftCards.value;
      await fetchGiftCardSuppliers();
      giftCardSuppliers.value = getGiftCardSuppliers.value;
      await fetchGiftCardCategories();
      giftCardCategories.value = getGiftCardCategories.value;
      await fetchGiftCardDepartments();
      giftCardDepartments.value = getGiftCardDepartments.value;
    });

    return {
      bar,
      showFilters,
      text_search,
      changeIcon,
      suplierFilter,
      categoryFilter,
      giftCardSuppliers,
      giftCardCategories,
      giftCardDepartments,
      getGiftCardSuppliers,
      giftCards,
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
</style>
