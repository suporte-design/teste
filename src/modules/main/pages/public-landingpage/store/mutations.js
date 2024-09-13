import * as types from "./mutation-types";

export default {
  /**
   * @param state
   * @param payload
   */
  [types.SET_INFLU_PRODUCTS_BY_CATEGORIES](state, payload) {
    state.productsByCategories = payload;
  },
};
