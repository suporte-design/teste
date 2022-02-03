import * as types from './mutation-types'

/**
 * Export all mutations
 */
export default {
    /**
     * @param state
     * @param reward
     */
    [types.SET_REWARD_INFO] (state, reward) {
        state.reward_info = reward
    },
    /**
     * @param state
     * @param in_request
     */
    [types.SET_IN_REQUEST] (state, in_request) {
        state.in_request = in_request
    },
    /**
     * @param state
     * @param in_request
     */
    [types.SET_TRADE_IN_REQUEST] (state, in_request) {
        state.trade_on_request = in_request
    },
}