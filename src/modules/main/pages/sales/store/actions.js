import services from "@/shared/http";
import * as types from "./mutation-types";
import moment from "moment";

/**
 * set questions action
 *
 * @param commit
 * @param payload
 */
export const setOrderData = ({ commit }, payload) => {
  commit(types.SET_ORDERS, payload);
};

export const setPeriodValue = ({ commit }, { period }) => {
  const startDate = moment();
  const dataFormatType = "YYYY-MM-DD";

  const created_at_end = startDate.format(dataFormatType);
  const created_at_begin = startDate
    .subtract(period, "days")
    .format(dataFormatType);

  commit(types.SET_PERIOD, { created_at_end, created_at_begin });
};

/**
 * set questions action
 *
 * @param commit
 * @param in_request
 */
export const setInRequest = ({ commit }, in_request) => {
  commit(types.SET_IN_REQUEST, in_request);
};

export const setShowCycle = ({ commit }, payload) => {
  commit(types.SET_ORDER_CYCLE, payload);
};

/**
 * action to fetch question
 *
 * @param dispatch
 * @param getters
 * @param rootGetters
 * @param state
 * @param payload
 * @returns {*}
 */
export const fetchOrdersAction = (
  { dispatch, getters, state, rootGetters },
  payload
) => {
  return new Promise((resolve, reject) => {
    if (!getters.getHasPeriod) {
      dispatch("setPeriodValue", { period: 7 });
    }

    dispatch("setInRequest", true);

    let params = Object.assign(
      {
        ...state.period,
        partner_id: rootGetters["auth/userPartnerId"],
        orderby: "created_at|desc",
        include_cancelled: true,
      },
      payload
    );

    services.sales
      .orders(params)
      .then((resources) => {
        dispatch("setOrderData", resources);
        resolve();
      })
      .catch((error) => reject(error))
      .finally(() => dispatch("setInRequest", false));
  });
};

export const fetchParametersByKeys = ({ dispatch }, payload) => {
  return new Promise((resolve, reject) => {
    services.me_store
      .params(payload)
      .then((res) => {
        dispatch("setShowCycle", res);
        resolve();
      })
      .catch((error) => reject(error));
  });
};
