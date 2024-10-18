import * as types from "./mutation-types";
import services from "@/shared/http";

/**
 * @param commit
 * @return {*}
 */
export const setProducts = ({ commit }, payload) => {
  commit(types.SET_INFLU_PRODUCTS_BY_CATEGORIES, payload);

  const allProducts = payload.flatMap(
    category => category?.prods_parent ?? category?.prods
  );

  commit(types.SET_ALL_PRODUCTS, allProducts);
};


/* Define os links das empresas disponiveis na LP Publica */
export const setCompaniesLinksLPCentralized = ({ commit }, payload ) => {
  commit(types.SET_COMPANIES_LINKS_LP_CENTRALIZED, payload?.linkStores);
}

/* Define os vouchers das empresas disponiveis no LP Publica */
export const setInfluencerVoucherLPCentralized = ({ commit }, payload ) => {
  commit(types.SET_INFLUENCER_VOUCHERS_LP_CENTRALIZED, payload?.vouchers);
}


/**
 * @param commit
 * @return {void}
 */
export const setLPCentralized = ({ commit }, payload) => {
  commit(types.SET_DASHBOARD_CENTRALIZED, payload);
};



/**
 * @param commit
 * @return {*}
 */
export const setInfluEcomCustomization = ({ commit }, payload) => {
  commit(types.SET_INFLU_DATA, payload);
};

/**
 * @param commit
 * @return {*}
 */
export const setCompanieDetails = ({ commit }, payload) => {
  commit(types.SET_COMPANIE_DETAILS, payload);
};

/**
 * @param commit
 * @return {*}
 */
export const setSidebarStatus = ({ commit }, payload) => {
  commit(types.SET_SIDEBAR_STATUS, payload);
};

/**
 * @param dispatch
 * @return {*}
 */
export const fetchInfluProducts =  ({ dispatch, state }, payload) => {
  const { lp_centralized } = state
  const { is_lp_centralized } = lp_centralized;

  const service = is_lp_centralized ? 
  services.public_landingpage.getProductsByCompany : 
  services.public_landingpage.getProductsByCategory

  return new Promise((resolve, reject) => {
    service({}, payload)
      .then((response) => {
        dispatch("setProducts", response.data);
        resolve();
      })
      .catch((error) => {
        reject(error);
        window.location.href = "/404";
      });
  });
};

/**
 * @param dispatch
 * @return {*}
 */
export const fetchInfluEcomCustomization = ({ dispatch }, payload) => {
  return new Promise((resolve, reject) => {
    services.public_landingpage
      .getEcommCustomization({}, payload)
      .then((response) => {
        dispatch("setInfluEcomCustomization", response);
        resolve();
      })
      .catch((error) => {
        reject(error);
        window.location.href = "/404";
      });
  });
};

/* Busca os Links e Vouchers das empresas disponiveis no Dash Centralizado  */
export const fetchLinksAndVouchers = async ({ dispatch }, payload) => {
  const output = await services.public_landingpage.getLinksAndVouchers({}, payload)

  if ( !output ) throw new Error('Houve um erro ao obter links e vouchers')

  dispatch('setCompaniesLinksLPCentralized', output)
  dispatch('setInfluencerVoucherLPCentralized', output)
}



/**
 * @param dispatch
 * @return {*}
 */
export const fetchCompanieDetails = ({ dispatch }, payload) => {
  return new Promise((resolve, reject) => {
    services.partner
      .parentBySlug(payload)
      .then((response) => {
        dispatch("setCompanieDetails", response);
        resolve();
      })
      .catch((error) => {
        reject(error);
        window.location.href = "/404";
      });
  });
};
