import * as types from "./mutation-types";

/**
 * Export all mutations
 */
export default {
  /**
   * @param state
   * @param payload
   */
  [types.SET_STORE_PRODUCTS](state, payload) {
    state.store_products = payload;
  },

  /**
   * @param state
   * @param payload
   */
  [types.SET_FAVORITE_PRODUCTS](state, payload) {
    state.favorites_products = payload;
  },

  /**
   * @param state
   * @param filter
   */
  [types.SET_STORE_SEARCH_FILTER](state, filter) {
    state.store_search_filter = filter;
  },
  /**
   * @param state
   * @param filter
   */
  [types.SET_FAVORITE_SEARCH_FILTER](state, filter) {
    state.favorite_search_filter = filter;
  },
  /**
   * @param state
   * @param link
   */ [types.SET_LANDING_PAGE_LINK](state, link) {
    state.landing_page_link = link;
  },
};
