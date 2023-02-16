import * as types from './mutation-types'

/**
 * Export all mutations
 */
export default {

    /**
     * @param state
     * @param banks
     */
    [types.SET_BANKS] ( state, banks ){
        state.banks = banks
    },

    /**
     * @param state
     * @param filter
     */
    [types.SET_BANK_FILTER] ( state, filter ){
        state.bank_filter_need = filter
    },
    [types.SET_DOCUMENTS](state,payload){
        state.documents = payload
    }
}