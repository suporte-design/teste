import * as types from "./mutation-types";

export default {
  /**
   * @param state
   * @param payload
   */
  [types.SET_INFLU_PRODUCTS_BY_CATEGORIES](state, payload) {
    state.productsByCategories = payload;
  },

  /**
   * @param state
   * @param payload
   */
  [types.SET_ALL_PRODUCTS](state, payload) {
    state.all_products = payload;
  },

  /**
   * @param state
   * @param payload
   */
  [types.SET_INFLU_DATA](state, payload) {
    state.influ_data = payload;
  },

  /**
   * @param state
   * @param payload
   */
  [types.SET_COMPANIE_DETAILS](state, payload) {
    state.company_details = payload;
  },

  /**
   * @param state
   * @param payload
   */
  [types.SET_SIDEBAR_STATUS](state, payload) {
    state.sidebar = payload;
  },

  [types.SET_DASHBOARD_CENTRALIZED](state, payload) {
    state.dashboard_centralized.is_dashboard_centralized = payload;
  },

  [types.SET_COMPANIES_LINKS_DASH_CENTRALIZED](state, payload) {
    state.dashboard_centralized.companies_links = payload;
  },

  [types.SET_INFLUENCER_VOUCHERS_DASH_CENTRALIZED](state, payload) {
    state.dashboard_centralized.vouchers = payload;
  },
};
