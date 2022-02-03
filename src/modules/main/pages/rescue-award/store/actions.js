import services from '@/shared/http'
import * as types from './mutation-types'

/**
 * set reward info action
 *
 * @param commit
 * @param payload
 */
export const setRewardInfo = ({ commit }, payload) => {
    commit(types.SET_REWARD_INFO, payload)
}

/**
 * set reward action on request
 *
 * @param commit
 * @param in_request
 */
export const setInRequest = ({ commit }, in_request) => {
    commit(types.SET_IN_REQUEST, in_request)
}
/**
 * set reward action on request
 *
 * @param commit
 * @param in_request
 */
export const setTradeInRequest = ({ commit }, in_request) => {
    commit(types.SET_TRADE_IN_REQUEST, in_request)
}

/**
 * action to fetch reward
 *
 * @param dispatch
 * @returns {*}
 */
export const fetchReward = ({ dispatch }) => {
    return new Promise( (resolve, reject) => {
        dispatch('setInRequest', true)
        services.rescue_award.getRewardInfo().then( (resources) => {
            dispatch('setRewardInfo', resources)
            resolve()
        }).catch( (error) => reject(error) )
            .finally( () => dispatch('setInRequest', false) )
    })
}

/**
 * action to fetch reward
 *
 * @param dispatch
 * @param payload
 * @returns {*}
 */
export const rescueReward = ({dispatch}, payload) => {
    return new Promise( (resolve, reject) => {
        dispatch('setTradeInRequest', true)
        services.rescue_award.rescueReward(payload).then( () => {
            dispatch('fetchReward')
            resolve()
        }).catch( (error) => reject(error) )
            .finally( () => dispatch('setTradeInRequest', false) )
    })
}