import * as types from './mutation-types'

/**
 * Export all mutations
 */
export default {

    /**
     * @param state
     * @param payload
     */
    [types.SET_SHOW_UP] (state, payload) {
        state.show_up = payload
    },
    /**
     * @param state
     * @param payload
     */
    [types.SET_SHOW_UP_WATCHED] (state, payload) {
        state.show_up_watched = payload
    },
    /**
     * @param state
     * @param payload
     */
    [types.SET_ORDER_TOTALS] (state, payload) {
        state.order_totals = payload
    },
    /**
     * @param state
     * @param range
     */
    [types.SET_DATE_RANGE] (state, range) {
        state.date_range = range
    },
    /**
     * @param state
     * @param on
     */
    [types.SET_ON_REQUEST] (state, on) {
        state.on_request= on
    },
    /**
     * @param state
     * @param payload
     */
    [types.SET_VISITOR_TOTALS] (state, payload) {
        state.visitors_totals= payload
    },
    /**
     * @param state
     * @param payload
     */
    [types.SET_VISITOR_GRAPH] (state, payload) {
        state.visitor_graph= payload
    },
    /**
     * @param state
     * @param payload
     */
    [types.SET_PARTNER_ACCEPTED] (state, payload) {
        state.partners_accepted= payload
    },
    /**
     * @param state
     * @param payload
     */
    [types.SET_VOUCHER] (state, payload) {
        state.voucher = payload
    },
    /**
     * @param state
     * @param payload
     */
    [types.SET_INVITES] (state, payload) {
        state.invites = payload
    },
    /**
     * @param state
     * @param payload
     */
    [types.SET_COMMISSION_OPENED] (state, payload) {
        state.commission_opened = payload
    },
    /**
     * @param state
     * @param payload
     */
    [types.SET_ECOMM] (state, payload) {
        state.ecomm = payload
    },
    /**
     * @param state
     * @param payload
     */
    [types.SET_SPREAD] (state, payload) {
        state.spread = payload
    }
}