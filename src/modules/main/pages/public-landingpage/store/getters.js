export const getProducts = ({ productsByCategories }) => {
  console.log('Products', productsByCategories)
  return productsByCategories;
};

export const getInfluData = ({ influ_data }) => {
  return influ_data.ecomm_customization || {};
};

export const getInfluEcomCustomization = ({ influ_data }) => {
  return influ_data || {};
};

export const getCompanieDetails = ({ company_details }) => {
  return company_details || {};
};

export const getSidebarStatus = ({ sidebar }) => sidebar

export const getAllProducts = ({ all_products }) => all_products

/* Retorna true se o usuario estiver na Landing Page Centralizada, false caso contrário */
export const isLPCentralized = ({ lp_centralized }) => 
  lp_centralized?.is_lp_centralized;

export const getInfluencerVoucherLPCentralized = ({ lp_centralized }) => 
  lp_centralized?.vouchers

export const getCompaniesLinksLPCentralized = ({ lp_centralized }) => 
  lp_centralized?.companies_links


