import services from "@/shared/http";
import * as types from "./mutation-types";
import { setLocalSlug } from "@/modules/partner/storage";

/**
 * update partner email
 *
 * @param state
 * @param commit
 * @param email
 * @returns {*}
 */
export const updatePartnerEmail = ({ state, commit }, { email }) => {
  return new Promise((resolve, reject) => {
    services.partner
      .updatePartner({ email_principal: email })
      .then(() => {
        commit(
          types.SET_PARTNER,
          Object.assign(state.partner, { email_principal: email })
        );
        resolve();
      })
      .catch(() => reject());
  });
};

/**
 * set partner action
 *
 * @param commit
 * @param payload
 */
export const setPartnerAction = ({ commit }, payload) => {
  commit(types.SET_PARTNER, payload);
  setLocalSlug(payload.slug);
};
/**
 * set partner action
 *
 * @param commit
 * @param payload
 */
export const setCustomerServiceAction = ({ commit }, payload) => {
  commit(types.SET_CUSTOMER_SERVICE, payload);
};
/**
/**
 * set partner action
 *
 * @param commit
 * @param payload
 */
export const setParamsAction = ({ commit }, payload) => {
  commit(types.SET_PARAMETERS, payload);
};

/**
 * action to fetch partner data from session
 *
 * @param dispatch
 * @param payload
 * @returns {Promise<unknown>}
 */
export const fetchPartnerBySlugAction = ({ dispatch }, payload) => {
  return new Promise((resolve, reject) => {
    services.partner
      .parentBySlug(payload)
      .then(async (response) => {
        await dispatch("setPartnerAction", response);
        resolve();
      })
      .catch((error) => {
        reject(error);
      });
  });
};
/**
 * action to fetch partner data from session
 *
 * @param dispatch
 * @param state
 * @returns {Promise<unknown>}
 */
export const fetchPartnerAction = ({ dispatch }) => {
  return new Promise((resolve, reject) => {
    services.partner
      .parent()
      .then(async (response) => {
        await dispatch("setPartnerAction", response);
        await dispatch("fetchParametersToPartnerAction", {
          partnerSlug: response.slug,
        });
        resolve();
      })
      .catch((error) => {
        reject(error);
      });
  });
};

/**
 * @param dispatch
 * @returns {Promise<unknown>}
 */
export const fetchParametersToPartnerAction = ({ dispatch }) => {
  return new Promise((resolve, reject) => {
    services.partner
      .params()
      .then((response) => {
        dispatch("setParamsAction", response);
        resolve();
      })
      .catch((error) => reject(error));
  });
};

/**
 * @param dispatch
 * @returns {Promise<unknown>}
 */
export const fetchCustomerServiceAction = ({ dispatch }, payload) => {
  return new Promise((resolve, reject) => {
    services.partner
      .customerService(payload)
      .then(async (response) => {
        await dispatch("setCustomerServiceAction", response);
        resolve();
      })
      .catch((error) => reject(error));
  });
};
