import * as types from "./mutation-types";

/**
 * Export all mutations
 */
export default {
  /**
   * @param state
   * @param payload
   */
  [types.SET_SHOW_UP](state, payload) {
    state.show_up = payload;
  },
  /**
   * @param state
   * @param payload
   */
  [types.SET_SHOW_UP_WATCHED](state, payload) {
    state.show_up_watched = payload;
  },
  /**
   * @param state
   * @param payload
   */
  [types.SET_ORDER_TOTALS](state, payload) {
    state.order_totals = payload;
  },
  /**
   * @param state
   * @param range
   */
  [types.SET_DATE_RANGE](state, range) {
    state.date_range = range;
  },
  /**
   * @param state
   * @param on
   */
  [types.SET_ON_REQUEST](state, on) {
    state.on_request = on;
  },
  /**
   * @param state
   * @param payload
   */
  [types.SET_VISITOR_TOTALS](state, payload) {
    state.visitors_totals = payload;
  },
  /**
   * @param state
   * @param payload
   */
  [types.SET_VISITOR_GRAPH](state, payload) {
    state.visitor_graph = payload;
  },
  /**
   * @param state
   * @param payload
   */
  [types.SET_PARTNER_ACCEPTED](state, payload) {
    state.partners_accepted = payload;
  },
  /**
   * @param state
   * @param payload
   */
  [types.SET_VOUCHER](state, payload) {
    state.voucher = payload;
  },
  /**
   * @param state
   * @param payload
   */
  [types.SET_INVITES](state, payload) {
    state.invites = payload;
  },
  /**
   * @param state
   * @param payload
   */
  [types.SET_COMMISSION_OPENED](state, payload) {
    state.commission_opened = payload;
  },
  /**
   * @param state
   * @param payload
   */
  [types.SET_ECOMM](state, payload) {
    state.ecomm = payload;
  },
  /**
   * @param state
   * @param payload
   */
  [types.SET_SPREAD](state, payload) {
    state.spread = payload;
  },

  /**
   * @param state
   * @param reward_points_received
   */
  [types.SET_POINTS_RECEIVED](state, reward_points_received) {
    state.reward_points_received = reward_points_received;
  },
  /**
   * @param state
   * @param reward_points_rescue
   */
  [types.SET_POINTS_RESCUE](state, reward_points_rescue) {
    state.reward_points_rescue = reward_points_rescue;
  },
  /**
   * @param state
   * @param reward_points_expired
   */
  [types.SET_POINTS_EXPIRED](state, reward_points_expired) {
    state.reward_points_expired = reward_points_expired;
  },
  /**
   * @param state
   * @param reward_points_balance
   */
  [types.SET_POINTS_BALANCE](state, reward_points_balance) {
    state.reward_points_balance = reward_points_balance;
  },
  /**
   * @param state
   * @param reward_ranking
   */
  [types.SET_POINTS_RANKING](state, reward_ranking) {
    state.reward_ranking = reward_ranking;
  },
  /**
   * @param state
   * @param reward_points_range
   */
  [types.SET_POINTS_RANGE](state, reward_points_range) {
    state.reward_points_range = reward_points_range;
  },
  /**
   * @param state
   * @param layout
   */
  [types.SET_DASHBOARD_LAYOUT](state, layout) {
    state.layout = layout;
  },

  /**
   * @param state
   * @param data
   */
  [types.SET_VISITORS_DATA](state, data) {
    state.visitors_data = data;
  },

  [types.SET_BANNER](state, data) {
    state.banner = data;
  },

  [types.SET_DOC_PENDING_DASH](state, data) {
    state.doc_pending_dash = data;
  },

  [types.SET_COMPANIES_LIST](state, data) {
    state.companies_list = data;
  },

  [types.SET_COMPANIES_REGISTERED_LIST](state, data) {
    state.companies_registered_list = data;
  },

  [types.SET_FLIP_THUMB](state, data) {
    state.flip_thumb = data;
  },
};
