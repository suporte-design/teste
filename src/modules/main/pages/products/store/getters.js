/**
 Export all getters from state
*/

/**
 * @param store_products
 * @returns {*[]|*}
 */
export const getStoreProducts = ({ store_products }) => {
  if (store_products.data) return store_products.data.filter((p) => p.price);
  else return [];
};

/**
 * @param store_products
 * @returns {*}
 */
export const getStoreProductsPagination = ({ store_products }) => {
  let pagination = Object.assign({ current_page: 1 }, store_products);
  delete pagination.data;
  return pagination;
};

/**
 * @param store_search_filter
 * @returns {boolean}
 */
export const hasStoreProductFilter = ({ store_search_filter }) =>
  !!store_search_filter && store_search_filter.length;

/**
 * @param favorites_products
 * @returns {*[]|*}
 */
export const getFavoritesProducts = ({ favorites_products }) => {
  if (favorites_products.data)
    return favorites_products.data.filter((p) => p.price);
  else return [];
};

/**
 * @param favorites_products
 * @returns {*}
 */
export const getFavoritesProductsPagination = ({ favorites_products }) => {
  let pagination = Object.assign({ current_page: 1 }, favorites_products);
  delete pagination.data;
  return pagination;
};

/**
 * @param favorite_search_filter
 * @returns {boolean}
 */
export const hasFavoriteProductFilter = ({ favorite_search_filter }) =>
  !!favorite_search_filter && favorite_search_filter.length;

/**
 * @param landing_page_link
 */
export const getLandingPageLink = ({ landing_page_link }) =>
  landing_page_link || "";
