<template>
  <div class="items-start" ref="supplier">
    <div class="filter-selector row" @click="openSelector('supplier')">
      <div class="col-3 column justify-center items-start q-pl-lg">
        <div
          class="row items-center justify-center"
          style="width: 3rem; height: 3rem"
        >
          <img
            v-if="index === 0"
            src="../assets/icons/supplier-icon.svg"
            alt=""
          />
          <img
            v-if="index === 1"
            src="../assets/icons/category-icon.svg"
            alt=""
          />
          <img
            v-if="index === 2"
            src="../assets/icons/value-monetary-icon.svg"
            alt=""
          />
        </div>
      </div>
      <div
        class="
          col-7
          column
          justify-center
          items-start
          text-filter-item
          border-bottom
        "
      >
        <slot></slot>
      </div>
      <div class="col-2 column justify-center items-center border-bottom">
        <img
          class=""
          ref="arrow"
          src="../assets/icons/down-arrow-icon.svg"
          alt=""
        />
      </div>
    </div>
    <div ref="selectorArea" class="selector-area">
      <label
        class="filter-selector-item row"
        v-for="item in items"
        :key="item.id"
        @click="
          selectOption(
            index === 0 ? item.fornecedor_id : item.categoria_id,
            index,
            index === 0 ? item.fornecedor_nome : item.categoria_nome
          )
        "
      >
        <div
          class="
            col-3
            column
            justify-center
            items-start
            border-bottom border-top
            q-pl-lg
          "
        >
          <input
            v-if="index !== 2"
            type="radio"
            :name="`${index === 0 ? 'supplier' : 'category'}`"
          />
        </div>
        <div
          v-if="index !== 2"
          class="
            col-7
            column
            justify-center
            items-start
            text-filter-item
            border-bottom border-top
          "
        >
          {{ index === 0 ? item.fornecedor_nome : item.categoria_nome }}
        </div>
        <div
          v-if="index === 2"
          class="
            col-7
            column
            justify-center
            items-start
            text-filter-item
            border-bottom border-top
          "
        >
          <input
            class="input-value"
            type="number"
            placeholder="Digite um valor máximo em R$"
            v-model="value_up_to"
          />
          <button
            style="
              width: 40px;
              height: 30px;
              background-color: #000;
              border: none;
              border-radius: 5px;
            "
            @click.prevent="selectOption(null, index, item.value)"
          >
            <img src="../assets/icons/search-icon.svg" style="height: 100%:" />
          </button>
        </div>
        <div
          class="
            col-2
            column
            justify-center
            items-center
            border-bottom border-top
          "
        ></div>
      </label>
    </div>
  </div>
</template>

<script>
import { ref } from "vue";
import { createNamespacedHelpers } from "vuex-composition-helpers";
const { useActions } = createNamespacedHelpers("rescue_award");
import { toMoneyLabel } from "@/shared/helpers/numbersManipulation";
import { Notify } from "quasar";

export default {
  name: "reward-filter-selector",
  props: {
    items: {
      type: Array,
      required: true,
    },
    index: {
      type: Number,
      required: true,
    },
    tags: {
      required: true,
    },
  },
  setup(props, root) {
    let filtersOptions = ref({}),
      value_up_to = ref(props.tags[2]);
    const supplier = ref(null),
      arrow = ref(null),
      selectorArea = ref(null),
      { fetchGiftCards } = useActions({ fetchGiftCards: "fetchGiftCards" });

    function openSelector(ref) {
      if (ref === "supplier") {
        if (!supplier.value.classList.contains("selector-opened")) {
          supplier.value.classList.add("selector-opened");
          arrow.value.classList.add("arrow-up");
          selectorArea.value.classList.add("selector-area-opened");
        } else {
          supplier.value.classList.remove("selector-opened");
          arrow.value.classList.remove("arrow-up");
          selectorArea.value.classList.remove("selector-area-opened");
        }
      }
    }

    const notify = () => {
      Notify.create({
        message: "Valor máximo inválido",
        position: "top-right",
        color: "red",
        icon: "fas fa-exclamation",
      });
    };

    async function selectOption(id, index, item) {
      filtersOptions.value = {};
      props.tags[0].forEach((item) => {
        if (item.index === "value") {
          filtersOptions.value.preco_ate = props.tags[2];
        }

        if (item.index === 0) {
          filtersOptions.value.fornecedor_id = item.id;
        }

        if (item.index === 1) {
          filtersOptions.value.categoria_id = item.id;
        }
      });

      if (index === 0) {
        filtersOptions.value.fornecedor_id = id;
      }

      if (index === 1) {
        filtersOptions.value.categoria_id = id;
      }

      if (index === 2) {
        const NUMERIC_REGEXP = /[-]{0,1}[\d]*[.]{0,1}[\d]+/g;
        if (
          value_up_to.value.match(NUMERIC_REGEXP) !== null &&
          value_up_to.value.match(NUMERIC_REGEXP).length > 1
        ) {
          filtersOptions.value.preco_ate = parseFloat(
            `${value_up_to.value.match(NUMERIC_REGEXP)[0]}.${
              value_up_to.value.match(NUMERIC_REGEXP)[1]
            }`
          );
        }
        if (
          value_up_to.value.match(NUMERIC_REGEXP) !== null &&
          value_up_to.value.match(NUMERIC_REGEXP).length === 1 &&
          value_up_to.value != ""
        ) {
          filtersOptions.value.preco_ate = parseFloat(
            `${value_up_to.value.match(NUMERIC_REGEXP)[0]}`
          );
        } else {
          notify();
          filtersOptions.value.preco_ate = props.tags[2];
        }
      }

      await fetchGiftCards({ ...filtersOptions.value });
      root.emit("filtered", {
        index: index === 2 ? "value" : index,
        id: id,
        name:
          typeof item === "string"
            ? item
            : toMoneyLabel(filtersOptions.value.preco_ate),
      });
    }
    /*
    watch(value_up_to, () => {
      //do sth
    });
*/
    return {
      supplier,
      arrow,
      selectorArea,
      openSelector,
      selectOption,
      value_up_to,
    };
  },
};
</script>

<style lang="scss">
.filter-selector,
.filter-selector-item,
.footer-filter {
  width: 100%;
  height: 50px;
  background-color: transparent;
}

.footer-filter {
  background-color: transparent !important;
}

.filter-selector-item {
  background: #eee;
}

.border-bottom {
  border-bottom: 1px solid #ccc;
}

.border-top {
  border-top: 1px solid #ccc;
}

.btn-apply-filter {
  width: 40%;
  height: 50%;
  background-color: #000;
  color: #fff;
  border: none;
}

.text-filter-item {
  font-size: 0.85rem;
}

.selector {
  max-height: 50px;
  overflow-y: hidden;
  transition: all 0.1s linear 0.1s;
}

.selector-area {
  width: 100%;
  max-height: 0;
  overflow-y: scroll;
}

.selector-area-opened {
  max-height: 200px;
}

.selector-opened {
  max-height: 300px;
}

.arrow-up {
  transform: rotate(180deg);
}

.input-value {
  width: 100%;
  height: 95%;
  padding: 0 1rem;
  background-color: transparent;
  border: none;
  border-bottom: 1px solid #00000099;
  &:focus {
    outline: none;
    border: none;
    border-bottom: 1px solid #000;
  }
}
</style>
