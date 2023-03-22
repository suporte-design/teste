import { baseURL } from "@/shared/http/api";

/**
 * @param state
 * @param getters
 * @param rootState
 * @returns {{}}
 */
export const getUserAccount = (state, getters, rootState) =>
  rootState.auth.user;

/**
 * @param state
 * @param getters
 * @param rootState
 * @returns {{}}
 */
export const getPartnerAccount = (state, getters, rootState) =>
  rootState.auth.user.partner || {};

/**
 *
 * @param state
 * @param getters
 * @param rootState
 * @return {string|*|{}}
 */
export const getPartnerBankAccount = (state, getters, rootState) => {
  let partner = rootState.auth.user.partner || {};
  return partner.bank_account || {};
};
/**
 *
 * @param state
 * @param getters
 * @param rootState
 * @return {string|*|{}}
 */
export const getPartnerPixAccount = (state, getters, rootState) => {
  let partner = rootState.auth.user.partner || {};
  return partner.pix_account || {};
};

export const getPartnerNetworks = (state, getters) => {
  let partner = getters.getPartnerAccount,
    networks = {};

  if (partner && partner.social_networks) {
    Object.keys(partner.social_networks).forEach((key) => {
      let nt = partner.social_networks[key];
      networks[nt.network] = nt.content;
    });
  }

  return networks;
};

export const getBanks = (state) => state.banks;

export const getBanksToOptions = (state) => {
  if (state.banks) {
    return state.banks
      .map((bank) => ({
        value: bank.codigo,
        label: `${bank.codigo} - ${bank.nome}`,
      }))
      .filter((bank) => {
        let needle = state.bank_filter_need;
        return (
          state.bank_filter_need === "" ||
          bank.label.toLowerCase().indexOf(needle) > -1
        );
      });
  }

  return [];
};

/**
 * @param state
 * @param getters
 * @param rootState
 * @return {{headers: {Authorization: string}, method: string, url: string}}
 */
export const getImageUploadConf = (state, getters, rootState) => {
  return {
    headers: {
      Authorization: `Bearer ${rootState.auth.token}`,
    },
    url: `${baseURL}/api/v1/partner/upload-photo`,
    method: "POST",
    field: "photo",
  };
};

export const getUserDocuments = (state) => state.documents;

export const getDocTypes = (state) => state.doc_types;

export const getParams = (state) => state.params;
