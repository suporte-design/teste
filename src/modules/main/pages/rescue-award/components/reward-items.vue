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
    <q-dialog v-model="bar" persistent position="bottom">
      <q-card class="card-rescue-award bg-grey-1">
        <q-bar class="card-rescue-award-bar bg-dark text-white">
          <q-icon name="whatshot" />
          <div class="text-bar">
            {{ $t("my_points.award.select_u_option", { type: option.title }) }}
          </div>
          <q-space />
          <q-btn
            dense
            flat
            icon="close"
            @click="
              tags = [
                {
                  index: 'value',
                  id: 0,
                  name: `#Valor até ${option.incentive_string}`,
                },
              ]
            "
            v-close-popup
          >
            <q-tooltip>Fechar</q-tooltip>
          </q-btn>
        </q-bar>
        <div class="card-rescue-award-container-full">
          <q-card-section class="q-pt-none">
            <div class="row justify-center" style="width: 100%">
              <div class="search-mobile">
                <img src="../assets/icons/search-icon.svg" alt="" />
                <input type="text" v-model="search_model" @input="searchGift" />
              </div>
            </div>
            <reward-card-information :value="option.incentive_string" />
            <div class="reward-container-page">
              <div
                class="filter-button-container row justify-center items-center"
                @click="openFilters"
              >
                <div class="row justify-center items-center">
                  <button
                    class="reward-filter-button row items-center justify-center"
                  >
                    FILTROS
                    <img
                      ref="arrowDown"
                      class="arrow-down-icon"
                      src="../assets/icons/arrow-down.svg"
                    />
                  </button>
                </div>
              </div>
              <div class="search-desktop">
                <img src="../assets/icons/search-icon.svg" alt="" />
                <input type="text" v-model="search_model" @input="searchGift" />
              </div>
            </div>
            <reward-filter
              v-if="isOpened"
              :filters="[
                giftCardSuppliers,
                giftCardCategories,
                [{ id: 1, valor: 0 }],
              ]"
              @filterList="updateList"
              :tags="[tags, option.incentive_string, data.amount]"
            />
            <div
              class="reward-container-page hashtag-container-area"
              style="justify-content: start"
              v-if="tags.length > 0"
            >
              <div
                class="hashtag-container"
                v-for="tag in tags"
                :key="tag"
                @click="removeTag(tag)"
              >
                <span
                  :class="`${tags.length >= 4 ? 'q-ml-xs' : 'q-ml-lg'}`"
                  :style="`${
                    tags.length >= 4 ? 'font-size: 0.9rem;' : 'font-size: 1rem;'
                  }`"
                  ><strong>{{ tag.name }}</strong></span
                >
                <span :class="`${tags.length >= 4 ? 'q-mr-xs' : 'q-mr-lg'}`"
                  ><img src="../assets/icons/cancel-icon.svg"
                /></span>
              </div>
            </div>
            <q-scroll-area
              :thumb-style="{ width: '5px' }"
              :content-style="{ width: '5px' }"
              :content-active-style="{ color: 'black' }"
              style="height: 65vh"
            >
              <div class="gift-cards-container row" v-if="giftCards !== null">
                <q-spinner
                  v-if="is_loading"
                  color="primary"
                  size="3em"
                  :thickness="2"
                />
                <reward-item
                  v-else
                  v-for="item in giftCards.data"
                  :item="item"
                  :key="`option-${item.id}`"
                  :option="option"
                  :data="data"
                />
              </div>
            </q-scroll-area>

            <div class="q-pa-lg flex flex-center">
              <pagination
                :resource="resource"
                :repository="onPageValueUpdated"
                :disabled="in_request"
              />
            </div>
          </q-card-section>
        </div>
      </q-card>
    </q-dialog>
  </div>
</template>

<script>
import { ref, onBeforeMount } from "vue";
import RewardItem from "./reward-item";
import RewardFilter from "./reward-filter";
import { createNamespacedHelpers } from "vuex-composition-helpers";
import Pagination from "../../../components/pagination";
import RewardCardInformation from "./reward-card-information";
const { useActions, useGetters } = createNamespacedHelpers("rescue_award");

export default {
  components: { Pagination, RewardItem, RewardFilter, RewardCardInformation },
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
  setup(props, root) {
    let giftCards = ref(null);
    let giftCardSuppliers = ref(null);
    let giftCardCategories = ref(null);
    let giftCardDepartments = ref(null);
    let isOpened = ref(false);
    let arrowDown = ref(null);
    let isExists = ref(null);
    let filtersOptions = ref({});
    let is_loading = ref(false);
    let search_model = ref(null);
    let tags = ref([
      {
        index: "value",
        id: 0,
        name: `#Valor até ${props.option.incentive_string}`,
      },
    ]);
    const resource = ref({}),
      filter_value = ref(null),
      current_page = ref(1),
      bar = ref(false),
      in_request = ref("false"),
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
      await fetchGiftCards({ preco_ate: props.data.amount });
      giftCards.value = getGiftCards.value;
      await fetchGiftCardSuppliers();
      giftCardSuppliers.value = getGiftCardSuppliers.value;
      await fetchGiftCardCategories();
      giftCardCategories.value = getGiftCardCategories.value;
      await fetchGiftCardDepartments();
      giftCardDepartments.value = getGiftCardDepartments.value;
    });

    function onSearchValueUpdated(value) {
      filter_value.value = value && value.length ? value : null;
      fetch();
    }

    function onPageValueUpdated({ page }) {
      current_page.value = page;
      fetch();
    }

    function onItemSelected(item) {
      bar.value = false;
      root.emit("selected", item);
    }

    function openFilters() {
      isOpened.value = !isOpened.value;
      if (isOpened.value) {
        arrowDown.value.classList.add("arrow-down-icon-opened");
      } else {
        arrowDown.value.classList.remove("arrow-down-icon-opened");
      }
    }

    function updateList(item) {
      if (isExists.value !== item.name) {
        isExists.value = item.name;
        giftCards.value = getGiftCards.value;
        if (item.index === "value") {
          tags.value = tags.value.filter((item) => item.index !== item.index);
        }

        tags.value.push({
          index: item.index,
          id: item.id,
          name: `#${
            item.index !== "value" ? item.name : "Valor até " + item.name
          }`,
        });
        openFilters();
      }
    }

    async function searchGift() {
      search_model.value;
      filtersOptions.value = {};
      tags.value.forEach((item) => {
        if (item.index === "value") {
          filtersOptions.value.preco_ate = parseFloat(
            item.name.replace("#Valor até R$ ", "").replace(",", ".")
          );
        }

        if (item.index === 0) {
          filtersOptions.value.fornecedor_id = item.id;
        }

        if (item.index === 1) {
          filtersOptions.value.categoria_id = item.id;
        }

        if (item.index === 2) {
          filtersOptions.value.departamento_id = item.id;
        }
      });

      if (search_model.value !== "") {
        filtersOptions.value.q = search_model.value;
      }

      await fetchGiftCards({ ...filtersOptions.value });
      giftCards.value = getGiftCards.value;
      is_loading.value = !is_loading.value;
    }

    async function removeTag(tag) {
      if (isExists.value === `${tag.name}`.replace("#", "")) {
        isExists.value = "";
      }

      let tagsReturned = tags.value.filter((item) => item.name !== tag.name);

      filtersOptions.value = {};
      tagsReturned.forEach((item) => {
        if (item.index === "value") {
          filtersOptions.value.prece_ate = props.data.amount;
        }

        if (item.index === 0) {
          filtersOptions.value.fornecedor_id = item.id;
        }

        if (item.index === 1) {
          filtersOptions.value.categoria_id = item.id;
        }

        if (item.index === 2) {
          filtersOptions.value.departamento_id = item.id;
        }
      });

      tags.value = tagsReturned;

      await fetchGiftCards({ ...filtersOptions.value });
      giftCards.value = getGiftCards.value;
      is_loading.value = !is_loading.value;
      setTimeout(() => {
        is_loading.value = !is_loading.value;
      }, 2000);
    }

    return {
      bar,
      updateList,
      removeTag,
      resource,
      in_request,
      tags,
      fetch,
      search_model,
      searchGift,
      onPageValueUpdated,
      onItemSelected,
      onSearchValueUpdated,
      getGiftCards,
      giftCards,
      giftCardSuppliers,
      giftCardCategories,
      giftCardDepartments,
      openFilters,
      isOpened,
      arrowDown,
    };
  },
};
</script>

<style lang="scss" scoped>
@media (max-width: 500px) {
  .text-bar {
    font-size: 0.6rem;
  }

  .search-mobile {
    width: 100%;
    input::placeholder {
      font-size: 0.6rem;
    }
  }

  .card-rescue-award-bar {
    opacity: 0;
    position: absolute;
  }
}

.card-rescue-award {
  width: 100vw;
  max-width: 100vw;
  min-height: 100vh;
  position: fixed;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  overflow: hidden;
  div.card-rescue-award-container-full {
    width: 100%;
    height: 100vh;
    max-height: 100vh;
    overflow-y: scroll;
    position: relative;
  }
}

.reward-container-page {
  width: 90%;
  margin: 0 auto;
  padding: 1rem 0;
  display: flex;
  justify-content: space-between;
}

.background-white-area-container {
  width: 80vw;
  min-height: 80vh;
  background-color: #ffffff;
  position: fixed;
  top: 0;
  left: 0;
}

.gift-cards-container {
  width: 80%;
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: 0 auto;
  background-color: transparent;
}

.filter-button-container {
  width: 90%;
  height: 35px;
  background-color: #ddd;
  margin: 1rem auto 0;
  div {
    width: 95%;
    height: 30px;
    background-color: #ddd;
  }
}

.reward-filter-button {
  width: 100%;
  background-color: transparent;
  border: none;
  position: relative;
}

.arrow-down-icon {
  position: absolute;
  top: 50%;
  right: 3%;
  transform: translateY(-50%);
}

.arrow-down-icon-opened {
  transform: rotate(180deg);
  top: 10%;
}

.info-filter-container {
  width: 100%;
  display: flex;
}

.info-filter {
  width: 100%;
  padding: 1.4rem 0;
  font-weight: 500;
  text-align: center;
  color: #00000077;
}

.search-desktop {
  opacity: 0;
  position: absolute;
}

.search-mobile {
  opacity: 1;
  position: relative;
  margin: 1.5rem 0;
  width: 90%;
  height: 40px;
  background-color: #fff;
  border-radius: 25px;
  position: relative;
  img {
    position: absolute;
    left: 8%;
    top: 50%;
    transform: translateY(-50%);
    z-index: 4;
  }
  input {
    width: 100%;
    height: 100%;
    border: none;
    outline: none;
    padding: 0 0 0 5rem;
    border-radius: 25px;
  }
}

.hashtag-container-area {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: space-between;
}

.hashtag-container {
  width: 90%;
  height: 35px;
  border-radius: 16px;
  margin: 0.5rem auto;
  background-color: #ccc;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: flex-start;
}

@media (min-width: 500px) {
  .gift-cards-container {
    width: 100%;
    margin: 0 auto;
    background-color: transparent;
    display: inline-block;
  }

  .hashtag-container-area {
    flex-direction: row;
    align-items: center;
    justify-content: flex-start;
  }

  .hashtag-container {
    width: 30%;
    margin: 0 1rem 0 0;
    border-radius: 8px;
  }
}

@media (min-width: 1200px) {
  .card-rescue-award-bar {
    opacity: 1;
    position: relative;
  }

  .card-rescue-award {
    width: 90vw;
    max-width: 90vw;
    min-height: 93vh;
    position: fixed;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
    overflow: hidden;
    div.card-rescue-award-container-full {
      width: 100%;
      height: 93vh;
      max-height: 93vh;
      overflow-y: scroll;
      position: relative;
    }
  }
  .gift-cards-container {
    padding: 0 5%;
  }

  .filter-button-container {
    width: 46.5%;
    height: 40px;
    background-color: #fff;
    border-radius: 12px;
    margin: 0 0 0 0;
    div {
      background-color: #fff;
      button {
        background-color: #fff;
        display: flex;
        justify-content: start;
      }
    }
  }

  .search-mobile {
    opacity: 0;
    position: absolute;
  }

  .search-desktop {
    opacity: 1;
    position: relative;
    width: 46.5%;
    height: 40px;
    background-color: #fff;
    border-radius: 25px;
    position: relative;
    img {
      position: absolute;
      left: 8%;
      top: 50%;
      transform: translateY(-50%);
      z-index: 4;
    }
    input {
      width: 100%;
      height: 100%;
      border: none;
      outline: none;
      padding: 0 0 0 5rem;
      border-radius: 25px;
    }
  }
}
</style>
