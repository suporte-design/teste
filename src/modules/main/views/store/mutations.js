import * as types from "./mutation-types";

/**
 * Export all mutations
 */
export default {
  [types.SET_PARAM](state, payload) {
    state.menu_param = payload;
  },
};
