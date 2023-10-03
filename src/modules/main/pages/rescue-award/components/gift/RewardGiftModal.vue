<template>
  <div class="q-pa-md q-gutter-sm">
    <q-btn
      class="full-width"
      @click="bar = true"
      unelevated
      color="dark"
      :loading="recuse_in_request"
      :label="$t('global.select')"
    />

    <q-dialog v-model="bar" full-width :maximized="true">
      <q-card>
        <q-bar class="bg-dark text-white padding-title">
          <q-icon name="redeem" />
          <div
            class="text-bar"
            v-html="
              $t('my_points.award.select_u_option', {
                type: option.title,
                value: toMoneyLabel(data.point.toFixed(2)),
              })
            "
          ></div>
          <q-space />
          <q-btn flat icon="close" v-close-popup>
            <q-tooltip>{{ $t("global.close") }}</q-tooltip>
          </q-btn>
        </q-bar>
        <q-card-section :style="`background-color: ${layout.body_background};`">
          <reward-card-information
            :data="data.point.toFixed(2)"
            v-if="!disabled"
          />
          <div
            class="bg-red-4 q-ma-xs default-rounded q-pa-xs text-white"
            v-if="disabled"
          >
            <ul>
              <li v-if="data.can_rescue">
                {{
                  $t("my_points.award.min_rescue_internal", {
                    value: toMoneyLabel(data.min_value),
                  })
                }}
              </li>
              <li v-if="data.doc_pend">
                {{ $t("my_points.award.doc_pend_rescue_internal") }}
              </li>
            </ul>
          </div>

          <div class="row q-ma-md" v-if="showFilters">
            <div class="col-12 col-md-3">
              <q-input
                outlined
                bg-color="white"
                bottom-slots
                v-model="text_search"
                label="Busca"
                dense
                style="width: 99%"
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
            <div class="col-12 col-md-3 itens-center">
              <q-select
                outlined
                clearable
                dense
                bg-color="white"
                v-model="suplierFilter"
                :options="giftCardSuppliers"
                option-label="fornecedor_nome"
                option-value="fornecedor_id"
                label="Fornecedores"
                class="selectFilter"
              />
            </div>
            <div class="col-12 col-md-3 itens-center">
              <q-select
                outlined
                clearable
                dense
                bg-color="white"
                v-model="categoryFilter"
                :options="giftCardCategories"
                option-label="categoria_nome"
                option-value="categoria_id"
                label="Categorias"
                class="selectFilter"
              />
            </div>
            <div class="col-12 col-md-3">
              <div class="row">
                <div class="col-2">
                  <q-btn flat icon="remove" color="white" class="bg-black" />
                </div>
                <div class="col-8">
                  <q-input
                    dense
                    outlined
                    type="number"
                    :debounce="1000"
                    bg-color="white"
                    class="q-ml-sm q-mr-sm"
                    v-model="valueWithTax"
                    label="Valor com taxa"
                  />
                </div>
                <div class="col-2">
                  <q-btn flat icon="remove" color="white" class="bg-black" />
                </div>
              </div>
            </div>
          </div>
          <hr />
          <div>
            <q-scroll-area
              :thumb-style="{ width: '5px' }"
              :content-style="{ width: '5px' }"
              :content-active-style="{ color: 'black' }"
              style="height: 72vh"
            >
              <div class="row q-pb-lg" v-if="giftCards.data.length">
                <reward-item
                  :data="data"
                  :item="item"
                  :option="option"
                  :disabled="disabled"
                  :key="`option-${item.id}`"
                  v-for="item in giftCards.data"
                />
              </div>
              <div
                v-else
                class="bg-grey-2 text-center q-pa-xl"
                v-html="$t('my_points.no_gift')"
              />
            </q-scroll-area>
          </div>
        </q-card-section>
      </q-card>
    </q-dialog>
  </div>
</template>

<script>
import RewardCardInformation from "./reward-card-information.vue";
import { createNamespacedHelpers } from "vuex-composition-helpers";
import { toMoneyLabel } from "@/shared/helpers/numbersManipulation";
import { ref, onBeforeMount, watch } from "vue";
import RewardItem from "./reward-item";
import helpers from "@/shared/helpers";

const { getCustomLayout } = helpers.customLayout;

const { useActions, useGetters } = createNamespacedHelpers("rescue_award");

export default {
  name: "RewardGiftModal",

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
    const bar = ref(false),
      showFilters = ref(true),
      text_search = ref(""),
      suplierFilter = ref(""),
      categoryFilter = ref(""),
      valueWithTax = ref(props.data.point.toFixed(2));

    let giftCards = ref(null),
      giftCardSuppliers = ref([]),
      giftCardCategories = ref([]),
      giftCardDepartments = ref([]),
      searchParams = ref({ preco_ate: props.data.point.toFixed(2) });

    const changeIcon = () =>
      !showFilters.value ? "keyboard_arrow_down" : "keyboard_arrow_up";

    const filterGifts = async () => {
        await fetchGiftCards(searchParams.value);
        giftCards.value = getGiftCards.value;
      },
      {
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

    watch(valueWithTax, (currentValue) => {
      let value = currentValue != "" ? currentValue : props.data.amount;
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

    const layout = getCustomLayout();

    return {
      bar,
      layout,
      giftCards,
      changeIcon,
      showFilters,
      text_search,
      valueWithTax,
      toMoneyLabel,
      suplierFilter,
      categoryFilter,
      giftCardSuppliers,
      giftCardCategories,
      giftCardDepartments,
      getGiftCardSuppliers,
    };
  },
};
</script>

<style lang="scss" scoped>
.container-width {
  width: 80% !important;
}
.padding-title {
  padding: 1.5em;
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
.text-bar {
  font-size: 13pt;
}

@media (max-width: 1024px) {
  .selectFilter {
    width: 100%;
  }
}
@media (max-width: 600px) {
  .text-bar {
    font-size: 9pt;
  }
}
</style>
