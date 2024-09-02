import * as types from "./mutations-types";
import services from "@/shared/http";


export const setLoading = ({ commit }, payload) => {
    commit(types.SET_LOADING, payload);
};

export const setCurrentPage = ({ commit }, payload) => {
    commit(types.SET_CURRENT_PAGE, payload);
};

export const setProducts = ({ commit }, payload) => {
    commit(types.SET_PRODUCTS, payload);
};

export const setSelectedAllProducts = ({ commit, state }) => {
    const products = state?.products?.data;
    
    if ( !products ) return console.warn('Não foi possível selecionar todos os produtos');

    if ( state?.select_all_products.length ) {

     commit(types.SET_SELECTED_ALL_PRODUCTS, [])
     
    } else {

        // Obter apenas os product_id dos produtos selecionados
        const getOnlyIDs = products.map(product => product.product_id)

        commit(types.SET_SELECTED_ALL_PRODUCTS, getOnlyIDs);
    }
}

export const setFilters = ({ commit }, payload) => {
    commit(types.SET_FILTERS, payload);
};

export const setParentsIDs = ({ commit }, payload) => {
    commit(types.SET_PARENTS_ID, payload);
};

export const setInfluencerID = ({ commit }, payload) => {
    commit(types.SET_INFLUENCER_ID, payload);
};

export const setFilterLikes = ({ commit }, payload) => {
    commit(types.SET_FILTER_LIKES, payload);
};

export const setOrderBy = ({ commit }, payload) => {
    commit(types.SET_ORDER_BY, payload);
};

export const setSelectedFilters = ({ commit }, payload) => {
    commit(types.SET_SELECTED_FILTERS, payload);
}

export const setPayloadProducts = ({ commit }, payload) => {
    commit(types.SET_PAYLOAD_PRODUCTS, payload);
}

export const setTextSearch = ({ commit }, payload) => {
    commit(types.SET_SEARCH_TEXT, payload);
}

export const resetFiltersPayloads = ({ commit }) => {
    commit(types.SET_SEARCH_TEXT, '');
    commit(types.SET_SELECTED_FILTERS, {});
    commit(types.SET_FILTER_LIKES, {});
    commit(types.SET_FILTERS, {});
    commit(types.SET_ORDER_BY, {});
    commit(types.SET_CURRENT_PAGE, 1);
}

export const fetchFilters = ({ dispatch }, payload) => {
    return new Promise((resolve, reject) => {
        services.my_lists
            .getFilters({}, payload)
            .then((data) => {
                dispatch("setFilters", data);
                resolve();
            })
            .catch((error) => reject(error));
    });
};

export const fetchProductsAndFilters = async ({ state, dispatch }) => {
    const { 
        text_search, selectedFilters, parent_ids, filter_likes, order_by, current_page,
        influencer_id
    } = state;

    
    const updatedPayloadProducts = {
        ...selectedFilters,
        parent_ids: parent_ids,
        partner_ids: influencer_id,
        filter_likes: filter_likes,
        order_by: order_by,
        page: current_page,
        favorites: 0,
    };

    console.log('PayloadProducts', updatedPayloadProducts)

    await fetchProducts({ dispatch }, updatedPayloadProducts)

    const payloadGetFilters = {
        parent_id: parent_ids[0],
        params: `?prod=${text_search}`
    }

    await fetchFilters({ dispatch }, payloadGetFilters)
}

export const fetchProducts = ({ dispatch }, payload) => {
    console.log('PayloadProducts 2', payload)
    return new Promise((resolve, reject) => {
        services.my_lists
            .getProducts(payload)
            .then((data) => {
                dispatch("setProducts", data);
                resolve();
            })
            .catch((error) => reject(error));
    });
};
