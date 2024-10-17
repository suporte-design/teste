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

/* Retorna true se o usuario estiver no Dash Centralizado, false caso contrário */
export const isDashboardCentralized = ({ dashboard_centralized }) => 
  dashboard_centralized?.is_dashboard_centralized;

export const getInfluencerVoucherDashCentralized = ({ dashboard_centralized }) => 
  dashboard_centralized?.vouchers

export const getCompaniesLinksDashCentralized = ({ dashboard_centralized }) => 
  dashboard_centralized?.companies_links


